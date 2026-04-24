import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Badge, type BadgeProps } from '../components/Badge'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = BadgeProps & { brand: Brand }

const meta: Meta<StoryArgs> = {
  title: 'Design System/Feedback/Badge',
  component: Badge,
  args: { brand: 'core', variant: 'neutral', children: 'Badge' },
  argTypes: {
    brand:   { control: 'select', options: ['core', 'vibe', 'night'] },
    variant: { control: 'select', options: ['neutral', 'success', 'warning', 'danger'] },
  },
  decorators: [
    (Story, ctx) => (
      <div data-brand={(ctx.args as StoryArgs).brand} className="p-8 bg-brand-surface">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<StoryArgs>

export const Neutral: Story = { args: { variant: 'neutral' } }
export const Success: Story = { args: { variant: 'success', children: 'Active' } }
export const Warning: Story = { args: { variant: 'warning', children: 'Pending' } }
export const Danger: Story  = { args: { variant: 'danger',  children: 'Failed' } }

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="neutral">Neutral</Badge>
      <Badge variant="success">Active</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="danger">Failed</Badge>
    </div>
  ),
}
