import React from 'react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export function Input({ label, error, id, className = '', ...props }: InputProps) {
  const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined)

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-brand-foreground">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={[
          'w-full rounded-[8px] bg-brand-surface text-brand-foreground',
          'placeholder:text-brand-muted px-3.5 py-2.5 text-sm transition-colors',
          error
            ? 'border-2 border-danger'
            : 'border-[1.5px] border-brand-border focus-visible:border-2 focus-visible:border-brand-focus',
          className,
        ].join(' ')}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${inputId}-error`} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
