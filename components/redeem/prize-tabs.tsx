"use client"

import Image from "next/image"
import { useRef, useState, type KeyboardEvent } from "react"
import { PRIZE_OPTIONS, type PrizeOption, type Project } from "./prize-data"

export function PrizeTabs({ onChoose }: { onChoose: (id: PrizeOption["id"]) => void }) {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const last = PRIZE_OPTIONS.length - 1
    let next = active
    if (e.key === "ArrowRight") next = active === last ? 0 : active + 1
    else if (e.key === "ArrowLeft") next = active === 0 ? last : active - 1
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = last
    else return
    e.preventDefault()
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const option = PRIZE_OPTIONS[active]

  return (
    <div>
      <div
        role="tablist"
        aria-label="Prize options"
        onKeyDown={onKeyDown}
        className="grid grid-cols-3 border-y-2 border-[var(--gold)]"
      >
        {PRIZE_OPTIONS.map((p, i) => {
          const selected = i === active
          return (
            <button
              key={p.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              role="tab"
              id={`tab-${p.id}`}
              aria-selected={selected}
              aria-controls={`panel-${p.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`font-ticket px-2 py-3.5 text-[1.15rem] leading-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white sm:py-5 sm:text-3xl ${
                i > 0 ? "border-l border-[var(--gold)]/40" : ""
              } ${selected ? "bg-[var(--gold)] text-[var(--ink)]" : "text-[var(--gold)] hover:bg-[var(--gold)]/10"}`}
            >
              {p.name}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${option.id}`}
        aria-labelledby={`tab-${option.id}`}
        tabIndex={0}
        className="pt-10 focus-visible:outline-none sm:pt-14"
      >
        <PrizePanel option={option} onChoose={onChoose} />
      </div>
    </div>
  )
}

function PrizePanel({ option, onChoose }: { option: PrizeOption; onChoose: (id: PrizeOption["id"]) => void }) {
  return (
    <div>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--gold)]">{option.short}</p>
          <h3 className="font-ticket mt-3 text-5xl text-white sm:text-6xl">{option.name}</h3>
          <p className="mt-5 max-w-xl text-[17px] leading-[1.7] text-slate-300">{option.summary}</p>
          <button
            type="button"
            onClick={() => onChoose(option.id)}
            className="font-ticket mt-7 inline-flex h-12 items-center bg-[var(--gold)] px-6 text-lg text-[var(--ink)] transition-colors hover:bg-[#d8bc72] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Choose the {option.name}
          </button>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">It could be</p>
          <ul className="mt-3 border-t border-white/10">
            {option.uses.map((use) => (
              <li key={use} className="border-b border-white/10 py-2.5 text-[15px] text-slate-200">
                {use}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14">
        <div className="flex items-center gap-4">
          <h4 className="shrink-0 text-xs font-medium uppercase tracking-[0.14em] text-teal">{option.workHeading}</h4>
          <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
        </div>
        <div className={`mt-6 grid gap-6 ${option.projects.length > 1 ? "md:grid-cols-2" : ""} ${option.projects.length > 2 ? "lg:grid-cols-3" : ""}`}>
          {option.projects.map((project) => (
            <ProjectCard key={project.name} project={project} wide={option.projects.length === 1} />
          ))}
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <article className={`border border-white/10 bg-[#111] ${wide ? "md:grid md:grid-cols-[1.2fr_1fr]" : ""}`}>
      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#0d0d0d] md:border-b-0">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-6 text-center text-sm text-slate-500">
            [Placeholder — app screenshots coming soon]
          </div>
        )}
      </div>
      <div className="p-5 sm:p-6">
        <p className="text-xs uppercase tracking-[0.12em] text-slate-400">{project.context}</p>
        <h5 className="mt-1.5 font-heading text-xl font-extrabold text-white">{project.name}</h5>
        <p className="mt-3 text-[15px] leading-[1.65] text-slate-300">{project.description}</p>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-slate-400">
          {project.features.map((f) => (
            <li key={f} className="before:mr-2 before:text-[var(--gold)] before:content-['—']">
              {f}
            </li>
          ))}
        </ul>
        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 font-heading text-[15px] font-bold text-teal underline-offset-4 hover:underline"
          >
            {project.linkLabel ?? "View"} <span aria-hidden="true">↗</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : (
          <p className="mt-5 text-[13px] text-slate-500">Private app, so no public demo.</p>
        )}
      </div>
    </article>
  )
}
