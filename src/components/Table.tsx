import React from 'react'

export interface TableColumn {
  key: string
  label: string
  width?: number
}

export interface TableProps {
  columns: TableColumn[]
  rows: Record<string, React.ReactNode>[]
  className?: string
}

export function Table({ columns, rows, className = '' }: TableProps) {
  return (
    <div
      className={[
        'rounded-[12px] border border-brand-border bg-brand-surface overflow-hidden font-brand',
        className,
      ].join(' ')}
    >
      <div className="flex bg-brand-background">
        {columns.map((col, i) => (
          <div
            key={col.key}
            className={[
              'flex items-center px-4 py-3 text-[13px] font-semibold text-brand-foreground shrink-0',
              i < columns.length - 1 ? 'border-r border-brand-border' : '',
            ].join(' ')}
            style={col.width ? { width: col.width } : { flex: 1 }}
          >
            {col.label}
          </div>
        ))}
      </div>
      {rows.map((row, ri) => (
        <div key={ri} className="flex bg-brand-surface border-t border-brand-border">
          {columns.map((col, ci) => (
            <div
              key={col.key}
              className={[
                'flex items-center px-4 py-3 text-[13px] text-brand-muted shrink-0',
                ci < columns.length - 1 ? 'border-r border-brand-border' : '',
              ].join(' ')}
              style={col.width ? { width: col.width } : { flex: 1 }}
            >
              {row[col.key]}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
