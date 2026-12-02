/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'rgb(var(--color-bg) / <alpha-value>)',
        sidebar: 'rgb(var(--color-surface) / <alpha-value>)',
        card: 'rgb(var(--color-surface) / <alpha-value>)',
        'card-hover': 'rgb(var(--color-elevated) / <alpha-value>)',
        elevated: 'rgb(var(--color-elevated) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        'border-focus': 'rgb(var(--color-primary) / <alpha-value>)',
        primary: {
          DEFAULT: 'rgb(var(--color-primary) / <alpha-value>)',
          hover: 'rgb(var(--color-primary-hover) / <alpha-value>)',
          light: 'rgb(var(--color-primary) / 0.85)',
          muted: 'rgb(var(--color-primary) / 0.12)',
        },
        secondary: {
          DEFAULT: 'rgb(var(--color-gold) / <alpha-value>)',
        },
        gold: {
          DEFAULT: 'rgb(var(--color-gold) / <alpha-value>)',
        },
        copper: {
          DEFAULT: 'rgb(var(--color-copper) / <alpha-value>)',
        },
        text: {
          primary: 'rgb(var(--color-text-primary) / <alpha-value>)',
          secondary: 'rgb(var(--color-text-secondary) / <alpha-value>)',
          muted: 'rgb(var(--color-text-muted) / <alpha-value>)',
        },
        success: {
          DEFAULT: 'rgb(var(--color-success) / <alpha-value>)',
          muted: 'rgb(var(--color-success) / 0.12)',
        },
        warning: {
          DEFAULT: 'rgb(var(--color-warning) / <alpha-value>)',
          muted: 'rgb(var(--color-warning) / 0.12)',
        },
        danger: {
          DEFAULT: 'rgb(var(--color-danger) / <alpha-value>)',
          muted: 'rgb(var(--color-danger) / 0.12)',
        },
        info: {
          DEFAULT: 'rgb(var(--color-info) / <alpha-value>)',
          muted: 'rgb(var(--color-info) / 0.12)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['"DM Serif Display"', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        'soft-sm': '0 1px 3px 0 rgba(16, 25, 21, 0.08)',
        'soft': '0 4px 16px -2px rgba(16, 25, 21, 0.12)',
        'glow-primary': '0 2px 10px -2px rgb(var(--color-primary) / 0.22)',
        'card': '0 1px 3px 0 rgba(16, 25, 21, 0.06), 0 1px 2px -1px rgba(16, 25, 21, 0.04)',
      },
    },
  },
  plugins: [],
}
