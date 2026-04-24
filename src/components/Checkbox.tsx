import React from 'react'

export interface CheckboxProps {
  checked?: boolean
  onChange?: (checked: boolean) => void
  children?: React.ReactNode
  disabled?: boolean
  className?: string
}

export function Checkbox({ checked = false, onChange, children, disabled = false, className = '' }: CheckboxProps) {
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
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="sr-only peer"
      />
      <span
        className={[
          'shrink-0 size-[18px] rounded-[4px] border-[1.5px] flex items-center justify-center transition-colors',
          'peer-focus-visible:ring-2 peer-focus-visible:ring-brand-primary/50 peer-focus-visible:ring-offset-1',
          checked
            ? 'bg-brand-primary border-brand-primary'
            : 'bg-brand-surface border-brand-border',
        ].join(' ')}
      >
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
            <path
              d="M1 3.5L3.8 6.5L9 1"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      {children && (
        <span className="text-[14px] text-brand-foreground select-none">{children}</span>
      )}
    </label>
  )
}
