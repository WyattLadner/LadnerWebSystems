"use client"

import { useState, type ReactNode } from "react"
import type { Prize } from "@/lib/redeem"
import { PrizeTabs } from "./prize-tabs"
import { RedeemForm } from "./redeem-form"

/** Shares the chosen prize between the prize tabs and the redemption form. */
export function RedeemClient({ closed, between }: { closed: boolean; between: ReactNode }) {
  const [chosen, setChosen] = useState<Prize | null>(null)

  function choose(id: Prize) {
    setChosen(id)
    const target = document.getElementById("redeem")
    if (target) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
    }
  }

  return (
    <>
      <section id="prizes" aria-labelledby="prizes-heading" className="scroll-mt-6 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--gold)]">Pick one</p>
          <h2 id="prizes-heading" className="font-ticket mt-3 text-5xl leading-[0.95] text-white sm:text-7xl">
            Choose your prize
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-[1.7] text-slate-300">
            Your ticket covers one of these three, designed and built from scratch for you. Look through them, try the
            examples, and choose the one that fits. You can also redeem now and decide after we talk.
          </p>
          <div className="mt-12">
            <PrizeTabs onChoose={choose} />
          </div>
        </div>
      </section>

      {between}

      <section id="redeem" aria-label="Redeem your ticket" className="scroll-mt-4 px-3 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <RedeemForm chosenPrize={chosen} closed={closed} />
        </div>
      </section>
    </>
  )
}
