import React from 'react'

type SystemStateVariant = 'error' | 'success'

export interface SystemStateProps {
  variant: SystemStateVariant
  title: string
  body: string
  actionLabel?: string
  onAction?: () => void
  className?: string
}

const config: Record<SystemStateVariant, {
  container: string
  iconBg: string
  iconText: string
  symbol: string
  button: string
}> = {
  error: {
    container: 'bg-danger/10 border border-danger',
    iconBg:    'bg-danger/20',
    iconText:  'text-danger',
    symbol:    '✕',
    button:    'bg-danger text-brand-on-primary',
  },
  success: {
    container: 'bg-success/10 border border-success',
    iconBg:    'bg-success/20',
    iconText:  'text-success',
    symbol:    '✓',
    button:    'bg-success text-brand-on-primary',
  },
}

export function SystemState({ variant, title, body, actionLabel, onAction, className = '' }: SystemStateProps) {
  const c = config[variant]
  return (
    <div
      className={[
        'flex flex-col gap-3 items-center justify-center text-center rounded-[12px] px-6 py-8 font-brand',
        c.container,
        className,
      ].join(' ')}
    >
      <div
        className={['size-14 rounded-full flex items-center justify-center text-2xl font-bold', c.iconBg, c.iconText].join(' ')}
        aria-hidden="true"
      >
        {c.symbol}
      </div>
      <p className="text-[15px] font-semibold text-brand-foreground leading-snug">{title}</p>
      <p className="text-[13px] text-brand-foreground leading-snug">{body}</p>
      {actionLabel && (
        <button
          onClick={onAction}
          className={['px-4 py-2 rounded-[6px] text-[13px] font-semibold hover:opacity-90 transition-opacity', c.button].join(' ')}
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
