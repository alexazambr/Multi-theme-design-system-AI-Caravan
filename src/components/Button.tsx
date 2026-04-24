import React from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: React.ReactNode
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:   'bg-brand-primary text-brand-on-primary hover:bg-brand-primary-hover disabled:opacity-40 disabled:cursor-not-allowed',
  secondary: 'bg-brand-surface text-brand-foreground border border-brand-border hover:bg-brand-subtle',
  ghost:     'bg-transparent text-brand-primary hover:bg-brand-primary-subtle border-[1.5px] border-brand-border',
  danger:    'bg-danger text-brand-on-primary hover:opacity-90',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3 text-base',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        'inline-flex items-center justify-center font-brand font-medium transition-colors rounded-[8px]',
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  )
}
