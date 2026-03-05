"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Theme = "dark-space" | "light-minimal" | "cosmic-purple"

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  themes: { value: Theme; label: string }[]
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark-space")
  const [mounted, setMounted] = useState(false)

  const themes: { value: Theme; label: string }[] = [
    { value: "dark-space", label: "Dark Space" },
    { value: "light-minimal", label: "Light Minimal" },
    { value: "cosmic-purple", label: "Cosmic Purple" },
  ]

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const root = document.documentElement
    root.classList.remove("theme-dark-space", "theme-light-minimal", "theme-cosmic-purple")
    root.classList.add(`theme-${theme}`)
  }, [theme, mounted])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}
