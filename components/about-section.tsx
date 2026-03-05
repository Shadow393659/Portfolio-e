"use client"

import { motion } from "framer-motion"
import { SectionWrapper, SectionHeading } from "@/components/section-wrapper"
import { Code2, Lightbulb, Rocket, Target } from "lucide-react"

const highlights = [
  {
    icon: Code2,
    title: "Clean Code Advocate",
    description:
      "Writing maintainable, scalable code following SOLID principles and industry best practices.",
  },
  {
    icon: Target,
    title: "Problem-First Approach",
    description:
      "500+ DSA problems solved on LeetCode, building a strong algorithmic foundation.",
  },
  {
    icon: Rocket,
    title: "Full Stack Builder",
    description:
      "End-to-end application development with the MERN stack, from database design to polished UIs.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learner",
    description:
      "Always exploring new technologies, patterns, and approaches to deliver better solutions.",
  },
]

export function AboutSection() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        title="About Me"
        subtitle="Driven by curiosity, powered by code. I build things that matter."
      />

      <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:w-1/2"
        >
          <div className="glass-glow rounded-2xl p-8">
            <p className="text-base leading-relaxed text-muted-foreground">
              {"I'm a Full Stack Developer with a deep passion for solving complex problems through elegant code. With a strong foundation in data structures and algorithms, I approach every project with analytical precision and creative thinking."}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {"My expertise spans the entire MERN stack — from crafting responsive, accessible front-ends with React to designing robust, scalable back-end systems with Node.js and MongoDB. I believe great software is built at the intersection of clean architecture and exceptional user experience."}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {"When I'm not coding, you'll find me tackling challenging algorithms on LeetCode or exploring new technologies to add to my toolkit."}
            </p>
          </div>
        </motion.div>

        {/* Highlight Cards */}
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:w-1/2">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="glass-glow group rounded-xl p-5 transition-all"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
