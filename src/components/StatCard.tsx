import React from 'react'

export interface StatCardProps {
  label: string
  value: string | number
  trend?: string
  className?: string
}

export function StatCard({ label, value, trend, className = '' }: StatCardProps) {
  return (
    <div
      className={[
        'flex flex-col gap-3 rounded-[8px] bg-brand-surface-raised border border-brand-border p-4 font-brand',
        className,
      ].join(' ')}
    >
      <div className="flex flex-col gap-[2px]">
        <p className="text-[28px] font-bold text-brand-foreground leading-tight">{value}</p>
        <p className="text-xs font-normal text-brand-muted">{label}</p>
      </div>
      {trend && <p className="text-xs text-brand-muted">{trend}</p>}
    </div>
  )
}
