import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { StatCard, type StatCardProps } from '../components/StatCard'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = StatCardProps & { brand: Brand }

const meta: Meta<StoryArgs> = {
  title: 'Design System/Data/StatCard',
  component: StatCard,
  args: { brand: 'core', label: 'Total Users', value: '12,480' },
  argTypes: {
    brand: { control: 'select', options: ['core', 'vibe', 'night'] },
    label: { control: 'text' },
    value: { control: 'text' },
    trend: { control: 'text' },
  },
  decorators: [
    (Story, ctx) => (
      <div data-brand={(ctx.args as StoryArgs).brand} className="p-4 bg-brand-surface">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<StoryArgs>

export const Default: Story = {}

export const WithTrend: Story = {
  args: { trend: '↑ 8% from last month' },
}

export const Grid: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 max-w-lg">
      <StatCard label="Total Users"  value="12,480" trend="↑ 8% from last month" />
      <StatCard label="Active Today" value="1,042"  trend="↓ 3% from yesterday" />
      <StatCard label="Revenue"      value="$84,200" trend="↑ 12% from last month" />
      <StatCard label="Open Issues"  value="17" />
    </div>
  ),
}
