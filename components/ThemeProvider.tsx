"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

// Clean corrupted theme values from localStorage before rendering
function cleanThemeStorage() {
  if (typeof window === "undefined") return

  try {
    const storedTheme = localStorage.getItem("theme")
    if (storedTheme && storedTheme !== storedTheme.trim()) {
      const cleanTheme = storedTheme.trim()
      if (["light", "dark", "system"].includes(cleanTheme)) {
        localStorage.setItem("theme", cleanTheme)
      } else {
        localStorage.removeItem("theme")
      }
    }
  } catch {
    // Ignore localStorage errors
  }
}

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  // Clean storage before first render
  React.useState(() => {
    cleanThemeStorage()
  })

  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
