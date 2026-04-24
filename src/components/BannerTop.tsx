import React from 'react'

export interface BannerTopProps {
  children: React.ReactNode
  onDismiss?: () => void
  className?: string
}

export function BannerTop({ children, onDismiss, className = '' }: BannerTopProps) {
  return (
    <div
      role="banner"
      className={[
        'flex h-12 items-center gap-3 bg-brand-primary px-5 font-brand',
        className,
      ].join(' ')}
    >
      <span
        className="shrink-0 size-5 rounded-full bg-brand-on-primary/20"
        aria-hidden="true"
      />
      <p className="flex-1 text-[13px] text-brand-on-primary">{children}</p>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="shrink-0 text-[13px] font-semibold text-brand-on-primary hover:opacity-75 transition-opacity"
        >
          Dismiss
        </button>
      )}
    </div>
  )
}
