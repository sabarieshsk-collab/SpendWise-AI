import React from 'react'

export const Card = ({
  children,
  className = '',
  title,
  subtitle,
  action,
  headerBorder = true,
  hoverable = false,
  ...props
}) => {
  return (
    <div
      className={`bg-card border border-border rounded-xl shadow-card transition-colors duration-150 ${
        hoverable ? 'hover:bg-elevated/40' : ''
      } ${className}`}
      {...props}
    >
      {(title || subtitle || action) && (
        <div
          className={`px-5 py-4 flex items-center justify-between gap-3 ${
            headerBorder ? 'border-b border-border/80' : ''
          }`}
        >
          <div>
            {title && (
              <h3 className="font-serif text-lg text-text-primary tracking-tight">{title}</h3>
            )}
            {subtitle && <p className="text-xs text-text-secondary mt-0.5">{subtitle}</p>}
          </div>
          {action && <div className="flex items-center gap-2 shrink-0">{action}</div>}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  )
}

export default Card
