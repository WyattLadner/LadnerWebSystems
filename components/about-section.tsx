import { MessageSquare, UserRound, Wrench } from "lucide-react"

export function AboutSection() {
  return (
    <section className="bg-surface px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="reveal mx-auto grid max-w-5xl gap-10 rounded-xl border border-faint bg-card p-7 sm:p-10 md:grid-cols-[auto_1fr] md:items-center lg:p-12">
        <div className="flex size-24 items-center justify-center rounded-full border border-teal-border bg-teal-dim sm:size-28">
          <UserRound className="size-11 text-teal" />
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-teal">Work directly with the builder</p>
          <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold text-foreground">Built by Wyatt</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            I’m Wyatt, the developer behind Ladner Web Systems. I build websites and automation systems for businesses that want a better way to turn online interest into customers.
          </p>
          <div className="mt-6 flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:gap-8">
            <span className="inline-flex items-center gap-2"><MessageSquare className="size-4 text-teal" />Direct communication</span>
            <span className="inline-flex items-center gap-2"><Wrench className="size-4 text-teal" />Hands-on development</span>
          </div>
        </div>
      </div>
    </section>
  )
}
