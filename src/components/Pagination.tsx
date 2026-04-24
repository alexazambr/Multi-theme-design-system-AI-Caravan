import React from 'react'

export interface PaginationProps {
  total: number
  current: number
  onChange?: (page: number) => void
  className?: string
}

export function Pagination({ total, current, onChange, className = '' }: PaginationProps) {
  const pages = Array.from({ length: total }, (_, i) => i + 1)
  return (
    <div className={['flex gap-1 items-center font-brand', className].join(' ')}>
      <button
        onClick={() => onChange?.(current - 1)}
        disabled={current <= 1}
        className="border border-brand-border rounded-[6px] px-2.5 py-1.5 text-[13px] text-brand-muted disabled:opacity-40"
      >
        ← Prev
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange?.(p)}
          className={[
            'size-8 rounded-[6px] flex items-center justify-center text-[13px] transition-colors',
            p === current
              ? 'bg-brand-primary text-brand-on-primary font-semibold'
              : 'text-brand-muted hover:bg-brand-subtle',
          ].join(' ')}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onChange?.(current + 1)}
        disabled={current >= total}
        className="border border-brand-border rounded-[6px] px-2.5 py-1.5 text-[13px] text-brand-muted disabled:opacity-40"
      >
        Next →
      </button>
    </div>
  )
}
