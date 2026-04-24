import React from 'react'

export interface ToggleProps {
  checked?: boolean
  onChange?: (checked: boolean) => void
  children?: React.ReactNode
  disabled?: boolean
  className?: string
}

export function Toggle({ checked = false, onChange, children, disabled = false, className = '' }: ToggleProps) {
  return (
    <label
      className={[
        'inline-flex items-center gap-2.5 cursor-pointer font-brand',
        disabled ? 'opacity-50 cursor-not-allowed' : '',
        className,
      ].join(' ')}
    >
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="sr-only peer"
      />
      <span
        className={[
          'relative shrink-0 w-11 h-6 rounded-full transition-colors',
          'peer-focus-visible:ring-2 peer-focus-visible:ring-brand-primary/50 peer-focus-visible:ring-offset-1',
          checked ? 'bg-brand-primary' : 'bg-brand-border',
        ].join(' ')}
      >
        <span
          className={[
            'absolute top-[2px] size-5 rounded-full bg-brand-surface shadow-brand-sm transition-transform',
            checked ? 'translate-x-[22px]' : 'translate-x-[2px]',
          ].join(' ')}
        />
      </span>
      {children && (
        <span className="text-[14px] text-brand-foreground select-none">{children}</span>
      )}
    </label>
  )
}
