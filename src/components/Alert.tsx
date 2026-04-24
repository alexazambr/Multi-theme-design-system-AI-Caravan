import React from 'react'

type AlertVariant = 'info' | 'success' | 'warning' | 'error'

export interface AlertProps {
  variant?: AlertVariant
  title?: string
  children: React.ReactNode
  className?: string
}

const variantClasses: Record<AlertVariant, string> = {
  info:    'bg-brand-secondary-background border-[1.5px] border-brand-border text-brand-primary',
  success: 'bg-success/10 border-[1.5px] border-success/30 text-success',
  warning: 'bg-warning/10 border-[1.5px] border-warning/30 text-warning',
  error:   'bg-danger/10 border-[1.5px] border-danger/30 text-danger',
}

export function Alert({ variant = 'info', title, children, className = '' }: AlertProps) {
  return (
    <div
      role="alert"
      className={[
        'flex flex-col gap-[4px] rounded-[10px] px-4 py-[14px] font-brand',
        variantClasses[variant],
        className,
      ].join(' ')}
    >
      {title && <p className="text-sm font-semibold leading-snug">{title}</p>}
      <p className="text-[13px] leading-snug opacity-90">{children}</p>
    </div>
  )
}
