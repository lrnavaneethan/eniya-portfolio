import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Expertise } from "@/components/expertise"
import { Education } from "@/components/education"
import { Skills } from "@/components/skills"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Expertise />
      <Education />
      <Skills />
      <Footer />
    </main>
  )
}
