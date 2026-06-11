"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { MapPin, BadgeCheck } from "lucide-react"

const stats = [
  { value: "1.2K+", label: "Followers" },
  { value: "780+", label: "Connections" },
  { value: "Rank 1", label: "MBA — Kongu" },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* soft teal backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 size-[640px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1.3fr_1fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent px-3 py-1 text-sm font-medium text-accent-foreground"
          >
            <BadgeCheck className="size-4 text-primary" />
            Boschler · Talent Acquisition
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Eniyavarshini <span className="text-gradient-teal">Vasudevan</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
          >
            Internal Communications · Talent Acquisition &amp; Workplace Culture. MBA graduate
            blending marketing, HR and strategic management to build people-first workplaces.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4 text-primary" /> Chennai, Tamil Nadu, India
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href="#experience"
              className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-105"
            >
              View Experience
            </a>
            <a
              href="https://www.linkedin.com/in/eniyavarshini-vasudevan-b32b20b0"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:bg-secondary"
            >
              LinkedIn Profile
            </a>
          </motion.div>

          <div className="mt-12 flex gap-8 border-t border-border pt-6">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
              >
                <div className="text-2xl font-semibold tracking-tight text-primary">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto"
        >
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-primary/15 blur-2xl" />
          <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-xl">
            <Image
              src="/eniya.jpg"
              alt="Portrait of Eniyavarshini Vasudevan"
              width={420}
              height={420}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="absolute -bottom-4 -left-4 rounded-2xl border border-border bg-background/90 px-4 py-3 shadow-lg backdrop-blur"
          >
            <div className="text-sm font-semibold">Bosch · Management Trainee</div>
            <div className="text-xs text-muted-foreground">Currently building EX &amp; comms</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
