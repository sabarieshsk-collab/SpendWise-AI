import React from 'react'
import { Link } from 'react-router-dom'

export const BrandIcon = ({ size = 36, className = '' }) => {
  return (
    <div
      className={`relative flex items-center justify-center rounded-lg bg-primary text-white border border-primary/20 shadow-soft-sm p-2 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <rect
          x="3"
          y="5"
          width="18"
          height="14"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.6"
          className="opacity-90"
        />
        <path
          d="M7 14L10.5 10.5L13.5 12.5L17 8.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="17" cy="8.5" r="1.4" fill="#C5A66A" />
      </svg>
    </div>
  )
}

export const Logo = ({ showTagline = false, size = 'default', to = '/dashboard' }) => {
  const iconSize = size === 'sm' ? 30 : size === 'lg' ? 42 : 36
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl'

  const content = (
    <div className="flex items-center gap-3 group select-none">
      <BrandIcon size={iconSize} />
      <div className="flex flex-col text-left">
        <div className="flex items-center gap-2">
          <span className={`font-serif tracking-tight text-text-primary leading-none ${textSize}`}>
            SpendWise
          </span>
          <span className="px-1.5 py-0.5 text-[9px] font-semibold tracking-widest uppercase rounded bg-secondary/15 text-secondary border border-secondary/30">
            AI
          </span>
        </div>
        {showTagline && (
          <span className="text-[11px] font-medium text-text-secondary tracking-wide mt-0.5">
            Plan. Track. Grow.
          </span>
        )}
      </div>
    </div>
  )

  if (to) {
    return (
      <Link to={to} className="transition-opacity hover:opacity-90 inline-flex">
        {content}
      </Link>
    )
  }

  return content
}

export default Logo
