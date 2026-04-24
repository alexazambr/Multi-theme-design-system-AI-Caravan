import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Alert, type AlertProps } from '../components/Alert'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = AlertProps & { brand: Brand }

const meta: Meta<StoryArgs> = {
  title: 'Design System/Feedback/Alert',
  component: Alert,
  args: { brand: 'core', variant: 'info', title: 'Heads up', children: 'This action cannot be undone.' },
  argTypes: {
    brand:   { control: 'select', options: ['core', 'vibe', 'night'] },
    variant: { control: 'select', options: ['info', 'success', 'warning', 'error'] },
    title:   { control: 'text' },
  },
  decorators: [
    (Story, ctx) => (
      <div data-brand={(ctx.args as StoryArgs).brand} className="p-4 bg-brand-subtle max-w-[360px]">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<StoryArgs>

export const Info: Story    = { args: { variant: 'info' } }
export const Success: Story = { args: { variant: 'success', title: 'Done!',   children: 'Your changes have been saved.' } }
export const Warning: Story = { args: { variant: 'warning', title: 'Caution', children: 'This may affect other records.' } }
export const Error: Story   = { args: { variant: 'error',   title: 'Error',   children: 'Something went wrong. Try again.' } }

export const NoTitle: Story = {
  args: { title: undefined, children: 'A brief notice with no title.' },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-3 max-w-[360px]">
      <Alert variant="info"    title="Info">Informational message.</Alert>
      <Alert variant="success" title="Success">Operation completed.</Alert>
      <Alert variant="warning" title="Warning">Proceed with care.</Alert>
      <Alert variant="error"   title="Error">Something went wrong.</Alert>
    </div>
  ),
}
