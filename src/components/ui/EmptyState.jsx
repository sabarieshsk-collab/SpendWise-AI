import React from 'react'

export const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
      {Icon && (
        <div className="w-11 h-11 rounded-xl bg-elevated border border-border flex items-center justify-center text-text-secondary mb-3">
          <Icon className="w-5 h-5" />
        </div>
      )}
      {title && <p className="text-sm font-semibold text-text-primary">{title}</p>}
      {description && (
        <p className="text-xs text-text-secondary mt-1 max-w-sm leading-relaxed">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export default EmptyState
