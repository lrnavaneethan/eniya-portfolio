"use client"

import { Reveal } from "@/components/reveal"
import { Briefcase } from "lucide-react"

const experiences = [
  {
    role: "Management Trainee",
    company: "Bosch Automotive Electronics India",
    type: "Full-time · Oragadam",
    period: "Oct 2025 — Present",
    duration: "9 mos",
    current: true,
    points: [
      "Driving internal communications and employee experience initiatives.",
      "Supporting talent and workplace culture programs across the plant.",
    ],
  },
  {
    role: "Intern",
    company: "Bosch Automotive Electronics India",
    type: "Trainee · On-site, Chennai",
    period: "Mar 2025 — Sep 2025",
    duration: "7 mos",
    points: ["Hands-on exposure to HR operations and internal communications."],
  },
  {
    role: "Early Talent Hiring — HR",
    company: "Caterpillar Inc.",
    type: "Internship · On-site, Chennai",
    period: "Jul 2024 — Jan 2025",
    duration: "7 mos",
    points: [
      "Owned talent sourcing, onboarding and campus placement workflows.",
      "Strengthened university relations and ran early-talent events.",
      "Managed candidate data and produced recruitment content.",
    ],
  },
  {
    role: "Industrial Training",
    company: "SKM Siddha & Ayurvedha Company (India) Ltd",
    type: "Trainee · On-site, Erode",
    period: "Sep 2021 — Oct 2021",
    duration: "2 mos",
    points: ["Early industrial exposure to operations and management practices."],
  },
]

export function Experience() {
  return (
    <section id="experience" className="bg-secondary/40 px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Experience</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Where I&apos;ve made an impact
          </h2>
        </Reveal>

        <div className="relative mt-12 space-y-6 before:absolute before:left-[19px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-border">
          {experiences.map((exp, i) => (
            <Reveal key={exp.role + exp.company} delay={i * 0.08} className="relative pl-14">
              <span
                className={`absolute left-0 top-1 grid size-10 place-items-center rounded-full border ${
                  exp.current
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-primary"
                }`}
              >
                <Briefcase className="size-4" />
              </span>
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">{exp.role}</h3>
                    <p className="text-sm font-medium text-primary">{exp.company}</p>
                    <p className="text-xs text-muted-foreground">{exp.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{exp.period}</p>
                    <p className="text-xs text-muted-foreground">{exp.duration}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2">
                  {exp.points.map((p) => (
                    <li key={p} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
