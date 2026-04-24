import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Loading, type LoadingProps } from '../components/Loading'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = LoadingProps & { brand: Brand }

const meta: Meta<StoryArgs> = {
  title: 'Design System/Feedback/Loading',
  component: Loading,
  args: { brand: 'core', variant: 'spinner' },
  argTypes: {
    brand:   { control: 'select', options: ['core', 'vibe', 'night'] },
    variant: { control: 'select', options: ['spinner', 'skeleton-card', 'progress-bar'] },
    value:   { control: { type: 'range', min: 0, max: 100 } },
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

export const Spinner: Story      = { args: { variant: 'spinner' } }
export const SkeletonCard: Story = { args: { variant: 'skeleton-card' } }
export const ProgressBar: Story  = { args: { variant: 'progress-bar', label: 'Uploading…', value: 68 } }

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-5 items-start">
      <Loading variant="spinner" />
      <Loading variant="skeleton-card" />
      <Loading variant="progress-bar" label="Uploading…" value={68} />
    </div>
  ),
}
