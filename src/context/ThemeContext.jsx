import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'

const THEME_STORAGE_KEY = 'spendwise_theme'
const ThemeContext = createContext(null)

const getSystemPrefersDark = () => {
  if (typeof window === 'undefined' || !window.matchMedia) return true
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

const resolveThemeValue = (mode) => {
  if (mode === 'dark' || mode === 'light') return mode
  return getSystemPrefersDark() ? 'dark' : 'light'
}

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY)
      if (saved === 'dark' || saved === 'light' || saved === 'system') {
        return saved
      }
    } catch {
      // Ignore storage errors
    }
    return 'system'
  })

  const [resolvedTheme, setResolvedTheme] = useState(() => resolveThemeValue(theme))

  const applyTheme = useCallback((mode) => {
    const resolved = resolveThemeValue(mode)
    setResolvedTheme(resolved)
    const root = document.documentElement
    root.classList.toggle('dark', resolved === 'dark')
    root.setAttribute('data-theme', resolved)
  }, [])

  useEffect(() => {
    applyTheme(theme)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage errors
    }
  }, [theme, applyTheme])

  useEffect(() => {
    if (theme !== 'system' || !window.matchMedia) return
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => applyTheme('system')
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [theme, applyTheme])

  const setTheme = useCallback((nextMode) => {
    if (nextMode === 'dark' || nextMode === 'light' || nextMode === 'system') {
      setThemeState(nextMode)
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const currentResolved = resolveThemeValue(prev)
      return currentResolved === 'dark' ? 'light' : 'dark'
    })
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return ctx
}

export default ThemeContext
