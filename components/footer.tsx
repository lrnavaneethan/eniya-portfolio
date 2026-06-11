"use client"

import { Reveal } from "@/components/reveal"
import { MapPin } from "lucide-react"

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

export function Footer() {
  return (
    <footer className="bg-foreground px-4 py-20 text-background">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Let&apos;s build great workplaces together.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-pretty leading-relaxed text-background/70">
            Open to conversations around talent, internal communications and workplace culture.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://www.linkedin.com/in/eniyavarshini-vasudevan-b32b20b0"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-105"
            >
              <LinkedinIcon className="size-4" />
              Connect on LinkedIn
            </a>
            <span className="inline-flex items-center gap-1.5 text-sm text-background/70">
              <MapPin className="size-4" /> Chennai, Tamil Nadu, India
            </span>
          </div>
        </Reveal>
        <p className="mt-12 text-xs text-background/50">
          © {new Date().getFullYear()} Eniyavarshini Vasudevan. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
