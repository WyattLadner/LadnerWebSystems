import * as z from "zod"

export const PRIZES = ["website", "mini-game", "web-app", "undecided"] as const
export type Prize = (typeof PRIZES)[number]

export const PRIZE_LABELS: Record<Prize, string> = {
  website: "Website",
  "mini-game": "Mini-Game",
  "web-app": "Web App",
  undecided: "Undecided",
}

export const redeemSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(200),
  phone: z.string().trim().max(30).optional().default(""),
  organization: z.string().trim().max(150).optional().default(""),
  code: z.string().trim().min(1, "Enter the claim code from your ticket.").max(40),
  prize: z.enum(PRIZES, { errorMap: () => ({ message: "Choose a prize, or pick Undecided." }) }),
  idea: z.string().trim().max(2000, "Keep it under 2,000 characters.").optional().default(""),
  // Honeypot: real visitors never see or fill this field.
  website_url: z.string().optional().default(""),
})

export type RedeemInput = z.infer<typeof redeemSchema>

export type RedeemResponse =
  | { ok: true }
  | {
      ok: false
      error: "invalid_code" | "validation" | "rate_limited" | "closed" | "server"
      message: string
      fields?: Partial<Record<keyof RedeemInput, string>>
    }
