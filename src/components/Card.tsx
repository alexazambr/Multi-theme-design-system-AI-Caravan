import React from 'react'

export interface CardProps {
  children: React.ReactNode
  className?: string
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={[
        'bg-brand-subtle rounded-brand-card border border-brand-border shadow-[0px_2px_8px_0px_rgba(0,0,0,0.05)] p-4',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  )
}
