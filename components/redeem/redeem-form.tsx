"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { PRIZES, PRIZE_LABELS, type Prize, type RedeemInput, type RedeemResponse } from "@/lib/redeem"

type Fields = Omit<RedeemInput, "prize"> & { prize: Prize | "" }
type FieldErrors = Partial<Record<keyof RedeemInput, string>>

const EMPTY: Fields = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  code: "",
  prize: "",
  idea: "",
  website_url: "",
}

function validate(f: Fields): FieldErrors {
  const e: FieldErrors = {}
  if (f.name.trim().length < 2) e.name = "Enter your name."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email address."
  if (!f.code.trim()) e.code = "Enter the claim code from your ticket."
  if (!f.prize) e.prize = "Choose a prize, or pick Undecided."
  return e
}

export function RedeemForm({ chosenPrize, closed }: { chosenPrize: Prize | null; closed: boolean }) {
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle")
  const [message, setMessage] = useState("")
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chosenPrize) setFields((f) => ({ ...f, prize: chosenPrize }))
  }, [chosenPrize])

  useEffect(() => {
    if (status === "success") successRef.current?.focus()
  }, [status])

  function set<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((f) => ({ ...f, [key]: value }))
    if (errors[key as keyof FieldErrors]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const clientErrors = validate(fields)
    setErrors(clientErrors)
    if (Object.keys(clientErrors).length) {
      setMessage("Please fix the highlighted fields.")
      const first = Object.keys(clientErrors)[0]
      document.getElementById(`gt-${first}`)?.focus()
      return
    }

    setStatus("submitting")
    setMessage("")
    try {
      const res = await fetch("/api/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      })
      const data = (await res.json()) as RedeemResponse
      if (data.ok) {
        setStatus("success")
        return
      }
      setStatus("idle")
      setMessage(data.message)
      if (data.fields) setErrors(data.fields)
    } catch {
      setStatus("idle")
      setMessage("Couldn't reach the server. Check your connection and try again.")
    }
  }

  if (closed) {
    return (
      <TicketShell>
        <h2 className="font-ticket text-5xl leading-[0.95] sm:text-6xl">Already redeemed</h2>
        <p className="mt-4 max-w-md text-[17px] leading-relaxed">
          This year&rsquo;s Golden Ticket has been claimed. Thanks to everyone who played Flatline&rsquo;s 12 Days of Christmas.
        </p>
      </TicketShell>
    )
  }

  if (status === "success") {
    return (
      <TicketShell>
        <div ref={successRef} tabIndex={-1} role="status" className="outline-none">
          <p className="text-xs font-bold uppercase tracking-[0.16em]">Claim received</p>
          <h2 className="font-ticket mt-2 text-5xl leading-[0.95] sm:text-6xl">You&rsquo;re all set, {fields.name.trim().split(" ")[0]}.</h2>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed">
            I&rsquo;ll email you at <strong className="break-words">{fields.email.trim()}</strong> to set up a quick conversation about
            your {fields.prize === "undecided" ? "options" : PRIZE_LABELS[fields.prize as Prize].toLowerCase()}.
          </p>
          <p className="mt-3 max-w-lg text-[17px] leading-relaxed">
            Hang on to your physical ticket. I&rsquo;ll ask to see it before we get started.
          </p>
        </div>
      </TicketShell>
    )
  }

  const busy = status === "submitting"

  return (
    <TicketShell>
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <div>
          <h2 id="redeem-heading" className="font-ticket text-[3.4rem] leading-[0.9] sm:text-7xl">
            Redeem
            <br />
            your prize
          </h2>
          <p className="mt-5 max-w-sm text-[16px] leading-relaxed">
            Enter the claim code from the back of your ticket. Not sure what you want yet? Pick &ldquo;Undecided&rdquo; and we&rsquo;ll
            figure it out together.
          </p>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.08em]">Redeem by January 31, 2027</p>
        </div>

        <form onSubmit={onSubmit} noValidate aria-labelledby="redeem-heading" className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Full name" error={errors.name}>
              <input
                id="gt-name"
                className="ticket-field"
                autoComplete="name"
                value={fields.name}
                onChange={(e) => set("name", e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "gt-name-error" : undefined}
              />
            </Field>
            <Field id="email" label="Email" error={errors.email}>
              <input
                id="gt-email"
                type="email"
                inputMode="email"
                className="ticket-field"
                autoComplete="email"
                value={fields.email}
                onChange={(e) => set("email", e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "gt-email-error" : undefined}
              />
            </Field>
            <Field id="phone" label="Phone" optional error={errors.phone}>
              <input
                id="gt-phone"
                type="tel"
                inputMode="tel"
                className="ticket-field"
                autoComplete="tel"
                value={fields.phone}
                onChange={(e) => set("phone", e.target.value)}
              />
            </Field>
            <Field id="organization" label="Business or organization" optional error={errors.organization}>
              <input
                id="gt-organization"
                className="ticket-field"
                autoComplete="organization"
                value={fields.organization}
                onChange={(e) => set("organization", e.target.value)}
              />
            </Field>
          </div>

          <Field id="code" label="Claim code" error={errors.code}>
            <input
              id="gt-code"
              className="ticket-field font-mono uppercase tracking-[0.12em]"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              value={fields.code}
              onChange={(e) => set("code", e.target.value)}
              aria-invalid={!!errors.code}
              aria-describedby={errors.code ? "gt-code-error" : undefined}
            />
          </Field>

          <fieldset aria-describedby={errors.prize ? "gt-prize-error" : undefined}>
            <legend className="mb-2 text-sm font-semibold">Preferred prize</legend>
            <div id="gt-prize" tabIndex={-1} className="grid grid-cols-2 gap-2 outline-none">
              {PRIZES.map((p) => {
                const checked = fields.prize === p
                return (
                  <label
                    key={p}
                    className={`flex min-h-12 cursor-pointer items-center gap-2.5 border-[1.5px] border-[var(--ink)] px-3 py-2 text-[15px] font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-1 has-[:focus-visible]:outline-[var(--ink)] ${
                      checked ? "bg-[var(--ink)] text-[var(--gold)]" : "hover:bg-black/5"
                    }`}
                  >
                    <input
                      type="radio"
                      name="prize"
                      value={p}
                      checked={checked}
                      onChange={() => set("prize", p)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`size-3 shrink-0 border-[1.5px] ${checked ? "border-[var(--gold)] bg-[var(--gold)]" : "border-[var(--ink)]"}`}
                    />
                    {p === "undecided" ? "Undecided" : PRIZE_LABELS[p]}
                  </label>
                )
              })}
            </div>
            {errors.prize && (
              <p id="gt-prize-error" className="mt-1.5 text-sm font-semibold text-[#7a1010]">
                {errors.prize}
              </p>
            )}
          </fieldset>

          <Field id="idea" label="Your idea" optional error={errors.idea}>
            <textarea
              id="gt-idea"
              rows={4}
              className="ticket-field resize-y"
              placeholder="A few sentences is plenty. It's fine if it's rough."
              value={fields.idea}
              onChange={(e) => set("idea", e.target.value)}
            />
          </Field>

          {/* Honeypot — hidden from people and screen readers */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="gt-website_url">Leave this empty</label>
            <input
              id="gt-website_url"
              tabIndex={-1}
              autoComplete="off"
              value={fields.website_url}
              onChange={(e) => set("website_url", e.target.value)}
            />
          </div>

          <div aria-live="polite" className="min-h-0">
            {message && <p className="border-l-4 border-[#7a1010] bg-black/5 px-3 py-2 text-[15px] font-semibold text-[#5c0c0c]">{message}</p>}
          </div>

          <button
            type="submit"
            disabled={busy}
            className="font-ticket flex h-14 w-full items-center justify-center bg-[var(--ink)] text-xl text-[var(--gold)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)] disabled:opacity-60 sm:w-auto sm:px-10"
          >
            {busy ? "Submitting…" : "Submit my claim"}
          </button>
          <p className="text-[13px] leading-relaxed text-[var(--ink-soft)]">
            Your details go only to me, so I can contact you about your prize. Nothing is added to a mailing list.
          </p>
        </form>
      </div>
    </TicketShell>
  )
}

function TicketShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="ticket-edge bg-[var(--gold)] px-7 py-10 text-[var(--ink)] sm:px-12 sm:py-14 lg:px-16">
      <div className="ticket-rule mb-8 sm:mb-10" aria-hidden="true" />
      {children}
      <div className="ticket-rule mt-8 sm:mt-10" aria-hidden="true" />
    </div>
  )
}

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string
  label: string
  optional?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={`gt-${id}`} className="mb-1.5 block text-sm font-semibold">
        {label}
        {optional && <span className="ml-1.5 font-normal text-[var(--ink-soft)]">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`gt-${id}-error`} className="mt-1.5 text-sm font-semibold text-[#7a1010]">
          {error}
        </p>
      )}
    </div>
  )
}
