import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Anton } from "next/font/google"
import { RedeemClient } from "@/components/redeem/redeem-client"
import "./redeem.css"

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" })

export const metadata: Metadata = {
  title: "Golden Ticket | Ladner Web Systems",
  description: "Redeem the Ladner Web Systems Golden Ticket from Flatline's 12 Days of Christmas.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
}

const STEPS = [
  { title: "Submit your claim", body: "Fill out the form below with the code from your ticket." },
  { title: "Choose your prize", body: "Pick a website, mini-game, or web app, or talk it through with me first." },
  { title: "Agree on the plan", body: "We settle the idea and exactly what's included before any work starts." },
  { title: "I build it", body: "I design and develop it, and check in with you along the way." },
  { title: "Review and receive", body: "You review it, we make a round of revisions, and it's yours." },
]

const CONDITIONS = [
  "Choose one prize: a website, a mini-game, or a web app.",
  "No purchase is required. The prize is free.",
  "The prize can be transferred once to another person or business.",
  "One round of revisions is included.",
  "Project scope is agreed on together before development begins.",
  "Domain names and hosting are not included. If your project needs them, I'll explain the options and any costs upfront. They're never required to redeem.",
  "Redeem by January 31, 2027.",
]

export default function RedeemPage() {
  const closed = process.env.REDEEM_CLOSED === "true"

  return (
    <div className={`gt ${anton.variable} min-h-screen bg-background text-foreground`}>
      <header className="px-4 pt-5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Link href="/" aria-label="Ladner Web Systems home">
            <Image src="/Ladner_Systems_trimmed.png" alt="Ladner Web Systems" width={660} height={189} className="h-10 w-auto sm:h-12" priority />
          </Link>
          <p className="text-right text-[11px] font-medium uppercase leading-snug tracking-[0.14em] text-slate-400 sm:text-xs">
            Flatline&rsquo;s 12 Days
            <br className="sm:hidden" /> of Christmas
          </p>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-4 pb-20 pt-12 sm:px-6 sm:pb-28 sm:pt-16 lg:px-8">
          <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_40%,transparent)]" />
          <div className="relative mx-auto max-w-6xl">
            <Image
              src="/golden-ticket-front.webp"
              alt="The Ladner Web Systems Golden Ticket: You've won a free custom digital creation. Found during Flatline's 12 Days of Christmas, December 2026, number 0001."
              width={1429}
              height={373}
              priority
              className="mx-auto h-auto w-full max-w-4xl -rotate-1 drop-shadow-[0_18px_30px_rgba(0,0,0,0.6)]"
            />

            <div className="mx-auto mt-12 max-w-4xl sm:mt-16">
              <h1 className="font-ticket text-[3.25rem] leading-[0.92] text-white sm:text-[5.5rem] lg:text-[6.5rem]">
                You found the <span className="text-[var(--gold)]">Golden&nbsp;Ticket.</span>
              </h1>
              <div className="mt-6 h-0.5 w-16 bg-teal" aria-hidden="true" />
              <p className="mt-6 max-w-2xl text-lg leading-[1.7] text-slate-300">
                Congratulations. You&rsquo;ve won one free custom digital creation from Ladner Web Systems, part of Flatline
                MMA&rsquo;s 12 Days of Christmas. Choose a website, a mini-game, or a web app, and I&rsquo;ll build it
                specifically for you. No purchase and no catch.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#prizes"
                  className="font-ticket inline-flex h-13 items-center justify-center bg-[var(--gold)] px-7 text-lg text-[var(--ink)] transition-colors hover:bg-[#d8bc72] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explore your prizes
                </a>
                <a
                  href="#redeem"
                  className="font-ticket inline-flex h-13 items-center justify-center border-2 border-[var(--gold)] px-7 text-lg text-[var(--gold)] transition-colors hover:bg-[var(--gold)]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Redeem your ticket
                </a>
              </div>
            </div>
          </div>
        </section>

        <RedeemClient
          closed={closed}
          between={
            <section aria-labelledby="how-heading" className="border-y border-white/10 bg-[#0d0d0d] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
              <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
                <div>
                  <h2 id="how-heading" className="font-ticket text-5xl leading-[0.95] text-white sm:text-6xl">
                    How it works
                  </h2>
                  <ol className="mt-10 space-y-0">
                    {STEPS.map((step, i) => (
                      <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-white/10 py-5 sm:grid-cols-[4rem_1fr]">
                        <span className="font-ticket text-4xl leading-none text-[var(--gold)] sm:text-5xl" aria-hidden="true">
                          {i + 1}
                        </span>
                        <div>
                          <h3 className="font-heading text-lg font-bold text-white">
                            <span className="sr-only">Step {i + 1}: </span>
                            {step.title}
                          </h3>
                          <p className="mt-1 text-[15px] leading-relaxed text-slate-400">{step.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h2 className="font-ticket text-5xl leading-[0.95] text-white sm:text-6xl">The fine print</h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-slate-400">The same terms as the back of your ticket, with a little more detail.</p>
                  <ul className="mt-8 border-t-2 border-[var(--gold)]">
                    {CONDITIONS.map((c) => (
                      <li key={c} className="border-b border-white/10 py-3.5 text-[15px] leading-relaxed text-slate-200">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          }
        />
      </main>

      <footer className="border-t border-white/10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <p className="font-heading text-base font-bold text-white">About Ladner Web Systems</p>
            <p className="mt-2 text-[15px] leading-relaxed text-slate-400">
              I&rsquo;m Wyatt Ladner. I build custom websites, web apps, and business automations for local businesses and
              organizations. Thanks to Flatline MMA for having me in the hunt.
            </p>
          </div>
          <Link href="/" className="font-heading text-[15px] font-bold text-teal underline-offset-4 hover:underline">
            ladnerwebsystems.com
          </Link>
        </div>
      </footer>
    </div>
  )
}
