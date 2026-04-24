import React from 'react'

type LoadingVariant = 'spinner' | 'skeleton-card' | 'progress-bar'

export interface LoadingProps {
  variant?: LoadingVariant
  label?: string
  value?: number
  className?: string
}

export function Loading({
  variant = 'spinner',
  label = 'Uploading…',
  value = 68,
  className = '',
}: LoadingProps) {
  if (variant === 'spinner') {
    return (
      <div className={['flex size-14 items-center justify-center font-brand', className].join(' ')}>
        <div className="size-10 rounded-full border-4 border-brand-border border-t-brand-primary animate-spin" />
      </div>
    )
  }

  if (variant === 'skeleton-card') {
    return (
      <div
        className={[
          'flex flex-col gap-2.5 rounded-[8px] bg-brand-primary-subtle border border-brand-border p-4 w-[220px] h-[130px] font-brand',
          className,
        ].join(' ')}
      >
        <div className="h-[52px] rounded-[4px] bg-brand-border animate-pulse" />
        <div className="h-2.5 w-[140px] rounded-[3px] bg-brand-border animate-pulse" />
        <div className="h-2 w-[100px] rounded-[3px] bg-brand-border/60 animate-pulse" />
      </div>
    )
  }

  return (
    <div className={['flex flex-col gap-2 w-[280px] font-brand', className].join(' ')}>
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-semibold text-brand-foreground">{label}</span>
        <span className="text-[12px] text-brand-muted">{value}%</span>
      </div>
      <div className="h-1.5 w-full rounded-[3px] bg-brand-border overflow-hidden">
        <div
          className="h-full rounded-[3px] loading-progress transition-all"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}
