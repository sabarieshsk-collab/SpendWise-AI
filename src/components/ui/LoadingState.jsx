import React from 'react'
import { Loader2 } from 'lucide-react'

export const LoadingState = ({ label = 'Loading financial records...' }) => {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 text-text-secondary">
      <Loader2 className="w-6 h-6 text-primary animate-spin" />
      <span className="text-xs font-medium tracking-wide">{label}</span>
    </div>
  )
}

export default LoadingState
