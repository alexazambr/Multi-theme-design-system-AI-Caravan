import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Toast, type ToastProps } from '../components/Toast'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = ToastProps & { brand: Brand }

const meta: Meta<StoryArgs> = {
  title: 'Design System/Feedback/Toast',
  component: Toast,
  args: { brand: 'core', variant: 'info', children: 'Changes saved successfully.', className: 'w-[300px]' },
  argTypes: {
    brand:       { control: 'select', options: ['core', 'vibe', 'night'] },
    variant:     { control: 'select', options: ['info', 'success', 'warning', 'error'] },
    actionLabel: { control: 'text' },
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

export const Info: Story    = { args: { variant: 'info' } }
export const Success: Story = { args: { variant: 'success', children: 'Changes saved.' } }
export const Warning: Story = { args: { variant: 'warning', children: 'Session expires soon.' } }
export const Error: Story   = { args: { variant: 'error',   children: 'Failed to save.' } }

export const WithAction: Story = {
  args: { variant: 'info', children: 'New version available.', actionLabel: 'Refresh' },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-[300px]">
      <Toast variant="info">Informational update.</Toast>
      <Toast variant="success">Saved successfully.</Toast>
      <Toast variant="warning">Session expires soon.</Toast>
      <Toast variant="error" actionLabel="Retry">Upload failed.</Toast>
    </div>
  ),
}
