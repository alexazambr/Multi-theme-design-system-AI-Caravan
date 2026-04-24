import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { EmptyState, type EmptyStateProps } from '../components/EmptyState'
import { Button } from '../components/Button'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = EmptyStateProps & { brand: Brand }

const meta: Meta<StoryArgs> = {
  title: 'Design System/Surfaces/EmptyState',
  component: EmptyState,
  args: { brand: 'core', title: 'No results found', description: 'Try adjusting your search or filters.' },
  argTypes: {
    brand:       { control: 'select', options: ['core', 'vibe', 'night'] },
    title:       { control: 'text' },
    description: { control: 'text' },
  },
  decorators: [
    (Story, ctx) => (
      <div data-brand={(ctx.args as StoryArgs).brand} className="p-4 bg-brand-surface max-w-[280px]">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<StoryArgs>

export const Default: Story = {}

export const WithAction: Story = {
  args: {
    title:       'No projects yet',
    description: 'Create your first project to get started.',
    action:      <Button variant="primary" size="sm">New Project</Button>,
  },
}

export const NoDescription: Story = {
  args: { description: undefined },
}
