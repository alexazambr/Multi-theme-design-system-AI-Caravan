import React from 'react'

type ToastVariant = 'info' | 'success' | 'warning' | 'error'

export interface ToastProps {
  variant?: ToastVariant
  children: React.ReactNode
  actionLabel?: string
  onAction?: () => void
  className?: string
}

const accentClasses: Record<ToastVariant, string> = {
  info:    'bg-brand-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  error:   'bg-danger',
}

const actionClasses: Record<ToastVariant, string> = {
  info:    'text-brand-primary',
  success: 'text-success',
  warning: 'text-warning',
  error:   'text-danger',
}

export function Toast({ variant = 'info', children, actionLabel, onAction, className = '' }: ToastProps) {
  return (
    <div
      role="status"
      className={[
        'flex items-center rounded-[8px] bg-brand-primary-subtle border border-brand-border shadow-[0px_4px_12px_0px_rgba(0,0,0,0.1)] overflow-hidden font-brand',
        className,
      ].join(' ')}
    >
      <span className={['w-1 self-stretch shrink-0', accentClasses[variant]].join(' ')} />
      <p className="flex-1 px-3 py-3 text-[13px] text-brand-foreground">{children}</p>
      {actionLabel && (
        <button
          onClick={onAction}
          className={[
            'shrink-0 pr-3 py-3 text-[12px] font-semibold hover:opacity-75 transition-opacity',
            actionClasses[variant],
          ].join(' ')}
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
