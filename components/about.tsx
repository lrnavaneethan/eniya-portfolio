"use client"

import { Reveal } from "@/components/reveal"

export function About() {
  return (
    <section id="about" className="px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">About</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            A dynamic MBA graduate building people-first workplaces.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            Dynamic MBA graduate with expertise in marketing, HR, and strategic management.
            Entrepreneurial owner of a thriving online business, demonstrating digital marketing
            prowess. I thrive in high-pressure settings, foster team engagement, and nurture strong
            professional relationships committed to continuous learning with exceptional
            communication and interpersonal skills.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
