"use client"

import { motion } from "framer-motion"

export function FloatingAstronaut() {
  return (
    <motion.div
      className="pointer-events-none absolute right-8 top-1/2 z-10 hidden -translate-y-1/2 opacity-20 lg:block"
      animate={{
        y: [0, -20, 0, 15, 0],
        rotate: [0, 5, -3, 2, 0],
      }}
      transition={{
        duration: 12,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg width="180" height="200" viewBox="0 0 180 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Helmet */}
        <ellipse cx="90" cy="60" rx="38" ry="40" stroke="currentColor" strokeWidth="2" className="text-neon-cyan" fill="none" />
        <ellipse cx="90" cy="58" rx="28" ry="28" fill="currentColor" className="text-neon-cyan" opacity="0.1" />
        {/* Visor */}
        <path d="M70 50 Q90 35 110 50 Q110 70 90 75 Q70 70 70 50Z" fill="currentColor" className="text-neon-blue" opacity="0.3" />
        {/* Body */}
        <rect x="68" y="95" width="44" height="55" rx="10" stroke="currentColor" strokeWidth="2" className="text-muted-foreground" fill="none" />
        {/* Backpack */}
        <rect x="55" y="100" width="14" height="35" rx="5" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground" fill="none" />
        {/* Left Arm */}
        <path d="M68 105 Q45 115 40 140" stroke="currentColor" strokeWidth="2" className="text-muted-foreground" fill="none" strokeLinecap="round" />
        {/* Right Arm */}
        <path d="M112 105 Q135 115 140 140" stroke="currentColor" strokeWidth="2" className="text-muted-foreground" fill="none" strokeLinecap="round" />
        {/* Left Leg */}
        <path d="M78 150 Q72 175 65 190" stroke="currentColor" strokeWidth="2" className="text-muted-foreground" fill="none" strokeLinecap="round" />
        {/* Right Leg */}
        <path d="M102 150 Q108 175 115 190" stroke="currentColor" strokeWidth="2" className="text-muted-foreground" fill="none" strokeLinecap="round" />
        {/* Helmet light reflection */}
        <ellipse cx="78" cy="48" rx="6" ry="3" fill="currentColor" className="text-neon-cyan" opacity="0.4" transform="rotate(-20 78 48)" />
      </svg>
    </motion.div>
  )
}
