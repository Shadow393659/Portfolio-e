"use client"

import { useState, type MouseEvent } from "react"
import { motion } from "framer-motion"
import { SectionWrapper, SectionHeading } from "@/components/section-wrapper"
import { ExternalLink, Github, Layers } from "lucide-react"

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "Full-featured e-commerce platform with cart, checkout, payment integration, and admin dashboard. Built for scalability and performance.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
    live: "#",
    github: "#",
  },
  {
    title: "Real-time Chat App",
    description:
      "Instant messaging application with WebSocket support, typing indicators, online status, and message history with media sharing.",
    tech: ["React", "Socket.io", "Node.js", "MongoDB"],
    live: "#",
    github: "#",
  },
  {
    title: "Task Management System",
    description:
      "Collaborative project management tool with drag-and-drop boards, task assignments, deadlines, and real-time team updates.",
    tech: ["React", "TypeScript", "Express", "MySQL"],
    live: "#",
    github: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "Space-themed developer portfolio with animated starfield, glassmorphism UI, multiple themes, and smooth Framer Motion animations.",
    tech: ["React", "TypeScript", "Tailwind", "Framer Motion"],
    live: "#",
    github: "#",
  },
]

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0]
  index: number
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: y * -12, y: x * 12 })
  }

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.15s ease-out",
      }}
      className="glass-glow group flex flex-col overflow-hidden rounded-2xl"
    >
      {/* Project Image Placeholder */}
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-secondary/30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,var(--neon-cyan)_0%,transparent_70%)] opacity-10 transition-opacity group-hover:opacity-20" />
        <Layers className="h-12 w-12 text-muted-foreground/40 transition-transform group-hover:scale-110" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-foreground">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {/* Tech Badges */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-border/50 bg-secondary/50 px-2.5 py-1 font-mono text-xs text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-5 flex gap-3">
          <a
            href={project.live}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-all hover:brightness-110"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Live Demo
          </a>
          <a
            href={project.github}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border/50 bg-secondary/30 px-4 py-2 text-xs font-medium text-foreground transition-all hover:bg-secondary/60"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export function ProjectsSection() {
  return (
    <SectionWrapper id="projects">
      <SectionHeading
        title="Featured Projects"
        subtitle="A selection of projects that showcase my skills and approach to building software."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </SectionWrapper>
  )
}
