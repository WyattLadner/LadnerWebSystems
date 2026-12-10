import { createHash, timingSafeEqual } from "node:crypto"
import { NextResponse } from "next/server"
import { PRIZE_LABELS, redeemSchema, type RedeemResponse } from "@/lib/redeem"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/*
 * Environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   REDEEM_CODE          The claim code printed on the ticket. Never shipped to the browser.
 *   REDEEM_WEBHOOK_URL   n8n webhook (POST) that emails you each valid claim.
 *   REDEEM_CLOSED        Set to "true" once the prize is claimed to close the form (redeploy).
 */

// Best-effort, per-instance rate limit. Paired with a non-guessable code and manual
// review, this is enough for a single-prize giveaway.
const WINDOW_MS = 15 * 60 * 1000
const MAX_ATTEMPTS = 6
const attempts = new Map<string, { count: number; resetAt: number }>()

function rateLimited(ip: string) {
  const now = Date.now()
  if (attempts.size > 5000) attempts.clear()
  const entry = attempts.get(ip)
  if (!entry || entry.resetAt < now) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return false
  }
  entry.count += 1
  return entry.count > MAX_ATTEMPTS
}

function normalizeCode(code: string) {
  return code.toUpperCase().replace(/[^A-Z0-9]/g, "")
}

function codeMatches(submitted: string, expected: string) {
  const a = createHash("sha256").update(normalizeCode(submitted)).digest()
  const b = createHash("sha256").update(normalizeCode(expected)).digest()
  return timingSafeEqual(a, b)
}

function reply(body: RedeemResponse, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } })
}

export async function POST(request: Request) {
  if (process.env.REDEEM_CLOSED === "true") {
    return reply({ ok: false, error: "closed", message: "This Golden Ticket has already been redeemed." }, 410)
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (rateLimited(ip)) {
    return reply(
      { ok: false, error: "rate_limited", message: "Too many attempts. Please wait 15 minutes and try again." },
      429,
    )
  }

  let json: unknown
  try {
    json = await request.json()
  } catch {
    return reply({ ok: false, error: "validation", message: "Something was wrong with that request." }, 400)
  }

  const parsed = redeemSchema.safeParse(json)
  if (!parsed.success) {
    const fields: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0])
      if (!fields[key]) fields[key] = issue.message
    }
    return reply({ ok: false, error: "validation", message: "Please fix the highlighted fields.", fields }, 400)
  }

  const data = parsed.data

  // Honeypot filled: pretend it worked, send nothing.
  if (data.website_url) return reply({ ok: true })

  const expected = process.env.REDEEM_CODE
  const webhookUrl = process.env.REDEEM_WEBHOOK_URL
  if (!expected || !webhookUrl) {
    console.error("Redeem: missing REDEEM_CODE or REDEEM_WEBHOOK_URL")
    return reply({ ok: false, error: "server", message: "Redemption isn't available right now. Please try again later." }, 500)
  }

  if (!codeMatches(data.code, expected)) {
    return reply(
      {
        ok: false,
        error: "invalid_code",
        message: "That claim code doesn't match. Check the back of your ticket and try again.",
        fields: { code: "Code doesn't match." },
      },
      400,
    )
  }

  const submittedAt = new Date().toLocaleString("en-US", { timeZone: "America/Chicago" })
  const prizeLabel = PRIZE_LABELS[data.prize]

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "golden_ticket_claim",
        name: data.name,
        email: data.email,
        phone: data.phone,
        organization: data.organization,
        prize: data.prize,
        prizeLabel,
        idea: data.idea,
        submittedAt,
        subject: `Golden Ticket claim: ${data.name} (${prizeLabel})`,
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) throw new Error(`n8n responded ${res.status}`)
  } catch (error) {
    console.error("Redeem: failed to notify n8n", error)
    return reply(
      { ok: false, error: "server", message: "Your code is valid, but something went wrong on my end. Please try again in a few minutes." },
      502,
    )
  }

  return reply({ ok: true })
}
