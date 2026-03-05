"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { FloatingAstronaut } from "@/components/floating-astronaut"
import { ArrowRight, Mail } from "lucide-react"

const subtitles = [
  "Problem Solver",
  "MERN Developer",
  "500+ DSA Problems Solved",
]

export function HeroSection() {
  const [currentSubtitle, setCurrentSubtitle] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const target = subtitles[currentSubtitle]
    let timeout: NodeJS.Timeout

    if (!isDeleting && displayText === target) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false)
      setCurrentSubtitle((prev) => (prev + 1) % subtitles.length)
    } else if (isDeleting) {
      timeout = setTimeout(() => {
        setDisplayText(target.slice(0, displayText.length - 1))
      }, 40)
    } else {
      timeout = setTimeout(() => {
        setDisplayText(target.slice(0, displayText.length + 1))
      }, 80)
    }

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentSubtitle])

  return (
    <section className="relative z-10 flex min-h-screen items-center px-6">
      <div className="mx-auto flex w-full max-w-6xl items-center">
        <div className="relative w-full lg:w-3/5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-xs tracking-wide text-primary">
              {"Available for opportunities"}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {"Hi, I'm "}
            <span className="text-glow text-primary">Noordeen</span>
            <br />
            <span className="text-muted-foreground">Full Stack Developer</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 flex items-center gap-2 font-mono text-lg text-muted-foreground md:text-xl"
          >
            <span className="text-primary">{">"}</span>
            <span>{displayText}</span>
            <span className="inline-block w-0.5 animate-pulse bg-primary" style={{ height: "1.2em" }} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:brightness-110"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="glass-glow inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-foreground transition-all hover:border-primary/50"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-14 flex gap-8 border-t border-border/50 pt-8"
          >
            {[
              { value: "500+", label: "DSA Problems" },
              { value: "10+", label: "Projects Built" },
              { value: "1+", label: "Years Coding" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Floating astronaut on the right */}
        <div className="relative hidden lg:block lg:w-2/5">
          <FloatingAstronaut />
        </div>
      </div>
    </section>
  )
}
