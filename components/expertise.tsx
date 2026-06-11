"use client"

import { Reveal } from "@/components/reveal"
import { Users, UserPlus, GraduationCap, Megaphone, Database, CalendarCheck } from "lucide-react"

const areas = [
  {
    icon: UserPlus,
    title: "Talent Acquisition",
    desc: "End-to-end sourcing, screening and onboarding of early talent.",
  },
  {
    icon: Megaphone,
    title: "Internal Communications",
    desc: "Crafting messaging that keeps teams aligned and engaged.",
  },
  {
    icon: Users,
    title: "Workplace Culture",
    desc: "Building people-first programs that strengthen employee experience.",
  },
  {
    icon: GraduationCap,
    title: "University Relations",
    desc: "Campus placement, partnerships and early-talent pipelines.",
  },
  {
    icon: CalendarCheck,
    title: "Event Management",
    desc: "Planning and running recruitment and engagement events.",
  },
  {
    icon: Database,
    title: "HR Data Management",
    desc: "Organizing candidate data with accuracy and confidentiality.",
  },
]

const highlights = [
  "Led early-talent hiring drives that streamlined campus recruitment across partner universities.",
  "Designed onboarding journeys that improved new-hire engagement from day one.",
  "Built recruitment content and internal comms that boosted candidate response rates.",
  "Managed end-to-end talent data with a focus on accuracy, privacy and reporting.",
  "Strengthened workplace culture through people-first events and engagement programs.",
]

export function Expertise() {
  return (
    <section id="expertise" className="px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            HR &amp; Talent Management
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Areas where people and strategy meet
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.07}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
                <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <a.icon className="size-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Requested bullet points below the HR & Talent Management section */}
        <Reveal delay={0.1}>
          <div className="mt-10 rounded-3xl border border-border bg-secondary/40 p-7 sm:p-9">
            <h3 className="text-xl font-semibold tracking-tight">Key Highlights</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {highlights.map((h) => (
                <li key={h} className="flex gap-3 text-sm leading-relaxed text-foreground/90">
                  <span className="mt-1.5 grid size-4 shrink-0 place-items-center rounded-full bg-primary/15">
                    <span className="size-1.5 rounded-full bg-primary" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
