"use client"

import { useEffect, useRef, useCallback } from "react"
import { useTheme } from "@/components/theme-provider"

interface Star {
  x: number
  y: number
  size: number
  opacity: number
  speed: number
  twinkleSpeed: number
  twinkleOffset: number
}

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const starsRef = useRef<Star[]>([])
  const animationRef = useRef<number>(0)
  const { theme } = useTheme()

  const isLight = theme === "light-minimal"

  const initStars = useCallback((width: number, height: number) => {
    const count = Math.floor((width * height) / 4000)
    starsRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 0.3 + 0.05,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinkleOffset: Math.random() * Math.PI * 2,
    }))
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = document.documentElement.scrollHeight
      initStars(canvas.width, canvas.height)
    }

    resize()
    window.addEventListener("resize", resize)

    let time = 0
    const animate = () => {
      time += 1
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      starsRef.current.forEach((star) => {
        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset)
        const currentOpacity = star.opacity * (0.5 + twinkle * 0.5)

        if (isLight) {
          ctx.fillStyle = `rgba(100, 120, 180, ${currentOpacity * 0.3})`
        } else {
          ctx.fillStyle = `rgba(200, 220, 255, ${currentOpacity})`
        }

        ctx.beginPath()
        ctx.arc(star.x, star.y + Math.sin(time * star.speed * 0.01) * 2, star.size, 0, Math.PI * 2)
        ctx.fill()

        if (star.size > 1.5 && !isLight) {
          ctx.fillStyle = `rgba(150, 200, 255, ${currentOpacity * 0.3})`
          ctx.beginPath()
          ctx.arc(star.x, star.y, star.size * 2, 0, Math.PI * 2)
          ctx.fill()
        }
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationRef.current)
    }
  }, [isLight, initStars])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  )
}
