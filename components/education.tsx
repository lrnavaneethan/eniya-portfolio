"use client"

import { Reveal } from "@/components/reveal"
import { Trophy } from "lucide-react"

const education = [
  {
    school: "Kongu Engineering College",
    degree: "Master of Business Administration — MBA",
    field: "Marketing",
    period: "Aug 2023 — Jul 2025",
    rank: true,
  },
  {
    school: "PSG College of Arts and Science",
    degree: "Bachelor of Business Administration — BBA",
    field: "Business Administration and Management",
    period: "Sep 2020 — Jun 2023",
  },
  {
    school: "RD International School",
    degree: "Schooling",
    field: "Team Leadership",
    period: "",
  },
]

export function Education() {
  return (
    <section id="education" className="bg-secondary/40 px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Education</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Academic foundation
          </h2>
        </Reveal>

        <div className="mt-12 space-y-5">
          {education.map((e, i) => (
            <Reveal key={e.school} delay={i * 0.08}>
              <div
                className={`rounded-2xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                  e.rank ? "border-primary/50" : "border-border"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">{e.school}</h3>
                    <p className="text-sm font-medium text-primary">{e.degree}</p>
                    <p className="text-sm text-muted-foreground">{e.field}</p>
                  </div>
                  {e.period && (
                    <span className="text-sm font-medium text-muted-foreground">{e.period}</span>
                  )}
                </div>
                {e.rank && (
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-3.5 py-1.5 text-sm font-semibold text-primary-foreground">
                    <Trophy className="size-4" />
                    Rank 1 — MBA, Kongu Engineering College
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
