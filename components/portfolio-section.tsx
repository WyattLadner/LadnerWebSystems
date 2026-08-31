import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    name: "Hancock Amusement",
    location: "Gulf Coast, MS",
    image: "/hancockamusement_hero.png",
    tags: ["Website", "League Information", "Mobile Optimized"],
    description: "A redesigned website for a regional amusement and gaming company, giving league players an easier way to check standings, stats, schedules, and company information from any device.",
    href: "https://hancockamusement.com",
  },
  {
    name: "Flatline MMA",
    location: "Bay Saint Louis, MS",
    image: "/flatline_hero.png",
    tags: ["Website", "Booking System", "Mobile Optimized"],
    description: "A full website and booking system for a local mixed martial arts gym, with program information, coach profiles, and a direct path for prospective members to get in touch.",
    href: "https://flatlinemma.vercel.app",
  },
]

export function PortfolioSection() {
  return (
    <section id="work" className="scroll-mt-20 bg-background px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="reveal text-center text-xs font-medium uppercase tracking-[0.12em] text-teal">Recent work</p>
        <h2 className="reveal mt-3 text-center font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold text-foreground">Websites built around real business needs</h2>
        <div className="mt-12 space-y-8">
          {projects.map((project, index) => (
            <article key={project.name} className="reveal grid overflow-hidden rounded-xl border border-faint bg-card lg:grid-cols-[1.15fr_0.85fr]">
              <div className={`relative aspect-[1902/982] overflow-hidden ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <Image src={project.image} alt={`${project.name} website homepage`} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover object-top transition-transform duration-500 hover:scale-[1.02]" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/35 to-transparent" />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-teal">{index === 0 ? "Featured project" : "Recent project"}</p>
                <h3 className="mt-3 font-heading text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold text-foreground">{project.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{project.location}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => <span key={tag} className="rounded border border-teal-border bg-teal-dim px-2.5 py-1 text-xs text-teal">{tag}</span>)}
                </div>
                <p className="mt-6 text-base leading-[1.7] text-muted-foreground">{project.description}</p>
                <a href={project.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-fit items-center gap-1.5 font-heading text-[15px] font-bold text-teal transition-opacity hover:opacity-80">
                  View Live Site <ArrowUpRight className="size-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
