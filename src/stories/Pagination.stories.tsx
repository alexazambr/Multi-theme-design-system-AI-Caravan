import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Pagination, type PaginationProps } from '../components/Pagination'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = PaginationProps & { brand: Brand }

const meta: Meta<StoryArgs> = {
  title: 'Design System/Data/Pagination',
  component: Pagination,
  args: { brand: 'core', total: 4, current: 2 },
  argTypes: {
    brand:   { control: 'select', options: ['core', 'vibe', 'night'] },
    total:   { control: { type: 'number', min: 1, max: 20 } },
    current: { control: { type: 'number', min: 1 } },
  },
  decorators: [
    (Story, ctx) => (
      <div data-brand={(ctx.args as StoryArgs).brand} className="p-4 bg-brand-subtle">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<StoryArgs>

export const Default: Story = {}

export const Interactive: Story = {
  render: (args) => {
    const [current, setCurrent] = useState(args.current ?? 1)
    return (
      <Pagination total={args.total} current={current} onChange={setCurrent} />
    )
  },
}
