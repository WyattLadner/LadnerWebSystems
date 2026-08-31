import { CalendarCheck, Monitor, Workflow } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    title: "Websites",
    description: "Professional websites built to turn visitors into calls, inquiries, and customers.",
    items: ["Custom design", "Mobile optimized", "Local business focused", "Fast launches"],
    icon: Monitor,
  },
  {
    title: "Lead Capture & Booking",
    description: "Make it easy for prospects to take the next step the moment they’re interested.",
    items: ["Contact forms", "Quote requests", "Appointment requests", "Booking and calendars", "Lead routing"],
    icon: CalendarCheck,
  },
  {
    title: "Automation & Business Systems",
    description: "Automate the repetitive work that happens after a customer reaches out.",
    items: ["Instant responses", "Follow-up workflows", "Owner notifications", "Lead tracking", "CRM integrations"],
    icon: Workflow,
  },
]

export function ServicesSection() {
  return (
    <section className="relative px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="relative z-10 mx-auto max-w-6xl">
        <p className="reveal text-center text-xs font-medium uppercase tracking-[0.12em] text-teal">What I build</p>
        <h2 className="reveal mt-3 text-center font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-bold text-foreground">
          One connected path from online interest to real customers
        </h2>
        <p className="reveal mx-auto mt-3 max-w-2xl text-center text-base text-muted-foreground">
          Practical systems built around how your business already works.
        </p>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card
              key={service.title}
              style={{ transitionDelay: `${index * 0.1}s` }}
              className="reveal group border border-faint bg-card transition-all hover:-translate-y-1 hover:border-teal-border hover:shadow-[0_-2px_0_0_var(--teal),0_0_20px_var(--teal-dim)]"
            >
              <CardHeader className="pb-2">
                <service.icon className="mb-2 size-6 text-teal" />
                <CardTitle className="font-heading text-lg font-bold text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                <ul className="mt-5 space-y-2 border-t border-faint pt-5">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="size-1.5 shrink-0 rounded-full bg-teal" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
