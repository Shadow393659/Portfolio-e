"use client"

import { motion } from "framer-motion"
import { SectionWrapper, SectionHeading } from "@/components/section-wrapper"
import { Trophy, Code2, Server, Zap } from "lucide-react"

const achievements = [
  {
    icon: Trophy,
    year: "2024",
    title: "500+ LeetCode Problems Solved",
    description:
      "Mastered data structures and algorithms by consistently solving complex problems across arrays, trees, graphs, dynamic programming, and more.",
  },
  {
    icon: Code2,
    year: "2023 - Present",
    title: "Full Stack Projects Delivered",
    description:
      "Built and deployed multiple production-grade applications using the MERN stack, handling everything from database architecture to responsive UI design.",
  },
  {
    icon: Server,
    year: "2023",
    title: "Industry-Ready Backend Systems",
    description:
      "Designed and implemented scalable RESTful APIs with authentication, authorization, rate limiting, and efficient database query patterns.",
  },
  
]

export function AchievementsSection() {
  return (
    <SectionWrapper id="achievements">
      <SectionHeading
        title="Achievements & Experience"
        subtitle="Key milestones in my journey as a developer."
      />

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-4 top-0 hidden h-full w-0.5 bg-border/50 md:left-1/2 md:block md:-translate-x-px" />

        <div className="flex flex-col gap-8 md:gap-12">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative flex flex-col md:flex-row ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Content */}
              <div className={`w-full md:w-1/2 ${i % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                <div className="glass-glow rounded-xl p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-md bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary">
                      {item.year}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Timeline Dot (desktop) */}
              <div className="absolute left-1/2 top-8 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-primary bg-background md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
