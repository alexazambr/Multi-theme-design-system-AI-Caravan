'use client'

import React, { useState } from 'react'

export interface Tab {
  id: string
  label: string
}

export interface TabsProps {
  tabs: Tab[]
  defaultTab?: string
  activeTab?: string
  onTabChange?: (id: string) => void
  className?: string
}

export function Tabs({ tabs, defaultTab, activeTab: controlledTab, onTabChange, className = '' }: TabsProps) {
  const [internalTab, setInternalTab] = useState(defaultTab ?? tabs[0]?.id ?? '')
  const active = controlledTab ?? internalTab

  function handleSelect(id: string) {
    if (controlledTab === undefined) setInternalTab(id)
    onTabChange?.(id)
  }

  return (
    <div
      role="tablist"
      className={[
        'inline-flex gap-[2px] p-1 rounded-[10px] bg-brand-primary-subtle font-brand',
        className,
      ].join(' ')}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === active
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => handleSelect(tab.id)}
            className={[
              'px-3.5 py-[7px] rounded-[7px] text-sm transition-colors',
              isActive
                ? 'bg-brand-surface text-brand-foreground font-semibold shadow-[0px_1px_4px_0px_rgba(0,0,0,0.08)]'
                : 'text-brand-muted font-normal hover:text-brand-foreground',
            ].join(' ')}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
