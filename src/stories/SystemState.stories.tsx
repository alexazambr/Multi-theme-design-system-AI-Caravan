import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { SystemState, type SystemStateProps } from '../components/SystemState'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = SystemStateProps & { brand: Brand }

const meta: Meta<StoryArgs> = {
  title: 'Design System/Feedback/SystemState',
  component: SystemState,
  args: {
    brand: 'core',
    variant: 'error',
    title: 'Something went wrong',
    body: "We couldn't load this. Try again.",
    actionLabel: 'Retry',
  },
  argTypes: {
    brand:   { control: 'select', options: ['core', 'vibe', 'night'] },
    variant: { control: 'select', options: ['error', 'success'] },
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

export const Error: Story = {
  args: { variant: 'error', title: 'Something went wrong', body: "We couldn't load this. Try again.", actionLabel: 'Retry' },
}

export const Success: Story = {
  args: { variant: 'success', title: 'All done!', body: 'Your changes were saved.', actionLabel: 'Continue' },
}

export const BothVariants: Story = {
  render: () => (
    <div className="flex gap-4 items-start flex-wrap">
      <SystemState variant="error"   title="Something went wrong" body="We couldn't load this. Try again." actionLabel="Retry"    className="w-[220px]" />
      <SystemState variant="success" title="All done!"            body="Your changes were saved."          actionLabel="Continue" className="w-[220px]" />
    </div>
  ),
}
