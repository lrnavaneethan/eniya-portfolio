"use client"

import { motion } from "framer-motion"
import { Reveal } from "@/components/reveal"

const skills = [
  "Team Leadership",
  "Talent Sourcing",
  "Onboarding",
  "Campus Placement",
  "University Relations",
  "Event Management",
  "Data Management",
  "Content Development",
  "Social Media Marketing",
  "Digital Marketing",
  "Adobe Photoshop",
  "Research Skills",
  "Customer Relationship Management (CRM)",
  "Product Management",
  "Logistics Management",
  "Business Ownership",
]

export function Skills() {
  return (
    <section id="skills" className="px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Skills</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            A versatile toolkit
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-3">
          {skills.map((s, i) => (
            <motion.span
              key={s}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              whileHover={{ y: -3 }}
              className="cursor-default rounded-full border border-border bg-card px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:border-primary/50 hover:text-primary"
            >
              {s}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
