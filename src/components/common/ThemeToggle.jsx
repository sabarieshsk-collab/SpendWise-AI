import React from 'react'
import { Sun, Moon, Monitor } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

export const ThemeToggle = ({ compact = false }) => {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme()

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
        title={`Current: ${resolvedTheme === 'dark' ? 'Executive Wealth (Dark)' : 'Modern Heritage (Light)'}`}
        className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-card hover:bg-elevated text-text-secondary hover:text-text-primary transition-colors"
      >
        {resolvedTheme === 'dark' ? (
          <Sun className="w-4 h-4 text-secondary" />
        ) : (
          <Moon className="w-4 h-4 text-primary" />
        )}
      </button>
    )
  }

  const options = [
    { id: 'light', label: 'Light', icon: Sun },
    { id: 'dark', label: 'Dark', icon: Moon },
    { id: 'system', label: 'System', icon: Monitor },
  ]

  return (
    <div
      role="group"
      aria-label="Theme preference"
      className="inline-flex items-center p-0.5 rounded-lg bg-elevated border border-border"
    >
      {options.map((opt) => {
        const Icon = opt.icon
        const active = theme === opt.id
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setTheme(opt.id)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
              active
                ? 'bg-card text-text-primary shadow-soft-sm border border-border/80'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{opt.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export default ThemeToggle
