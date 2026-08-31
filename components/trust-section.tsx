import { ArrowRight, Handshake, Inbox, MessageSquareText, Search } from "lucide-react"

const journey = [
  { title: "Get found", description: "A clear, credible website puts your business in front of the right people.", icon: Search },
  { title: "Capture the lead", description: "Simple forms, quote requests, and booking options make the next step easy.", icon: Inbox },
  { title: "Follow up", description: "Quick responses and organized workflows keep good opportunities from going cold.", icon: MessageSquareText },
  { title: "Close the customer", description: "You get the context you need to turn a qualified inquiry into new business.", icon: Handshake },
]

export function TrustSection() {
  return (
    <section className="relative bg-surface px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="relative mx-auto max-w-6xl">
        <p className="reveal text-center text-xs font-medium uppercase tracking-[0.12em] text-teal">The customer journey</p>
        <h2 className="reveal mt-3 text-center font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-bold text-foreground">The website is only the beginning</h2>
        <p className="reveal mx-auto mt-4 max-w-2xl text-center text-base text-muted-foreground">
          Ladner Web Systems can help handle the entire path—not just the website.
        </p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {journey.map((point, index) => (
            <div key={point.title} style={{ transitionDelay: `${index * 0.1}s` }} className="reveal relative rounded-lg border border-faint bg-card p-6">
              <div className="flex size-11 items-center justify-center rounded-full border border-teal-border bg-teal-dim">
                <point.icon className="size-5 text-teal" />
              </div>
              <h3 className="mt-5 font-heading text-base font-bold uppercase tracking-wide text-foreground">{point.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{point.description}</p>
              {index < journey.length - 1 && <ArrowRight className="absolute -right-4 top-1/2 z-10 hidden size-6 -translate-y-1/2 text-teal lg:block" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
