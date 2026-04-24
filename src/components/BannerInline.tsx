import React from 'react'

export interface BannerInlineProps {
  title: string
  children: React.ReactNode
  linkLabel?: string
  onLink?: () => void
  className?: string
}

export function BannerInline({ title, children, linkLabel, onLink, className = '' }: BannerInlineProps) {
  return (
    <div
      className={[
        'flex gap-3 items-start rounded-[8px] bg-brand-primary-subtle border border-brand-border px-3.5 py-3 font-brand',
        className,
      ].join(' ')}
    >
      <div
        className="shrink-0 size-10 rounded-[6px] bg-brand-subtle border border-brand-border flex items-center justify-center"
        aria-hidden="true"
      >
        <span className="size-3.5 rounded-full bg-brand-primary/30" />
      </div>
      <div className="flex flex-col gap-1 min-w-0 flex-1">
        <p className="text-[13px] font-semibold text-brand-foreground leading-snug">{title}</p>
        <p className="text-[12px] text-brand-muted leading-snug">{children}</p>
        {linkLabel && (
          <button
            onClick={onLink}
            className="text-left text-[12px] font-semibold text-brand-primary hover:opacity-75 transition-opacity"
          >
            {linkLabel}
          </button>
        )}
      </div>
    </div>
  )
}
