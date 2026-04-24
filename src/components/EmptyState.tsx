import React from 'react'

export interface EmptyStateProps {
  title: string
  description?: string
  action?: React.ReactNode
  className?: string
}

export function EmptyState({ title, description, action, className = '' }: EmptyStateProps) {
  return (
    <div
      className={[
        'flex flex-col items-center justify-center gap-[10px] px-5 py-6 text-center font-brand',
        'rounded-[8px] bg-brand-surface-raised border border-brand-border',
        className,
      ].join(' ')}
    >
      <div className="w-8 h-8 rounded-full bg-brand-subtle flex items-center justify-center">
        <span className="text-brand-muted text-base" aria-hidden="true">○</span>
      </div>
      <p className="text-sm font-semibold text-brand-foreground">{title}</p>
      {description && <p className="text-xs text-brand-muted max-w-xs">{description}</p>}
      {action && <div>{action}</div>}
    </div>
  )
}
