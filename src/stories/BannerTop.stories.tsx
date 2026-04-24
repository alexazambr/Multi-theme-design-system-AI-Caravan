import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { BannerTop, type BannerTopProps } from '../components/BannerTop'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = BannerTopProps & { brand: Brand }

const meta: Meta<StoryArgs> = {
  title: 'Design System/Feedback/BannerTop',
  component: BannerTop,
  args: {
    brand: 'core',
    children: 'Scheduled maintenance Sunday 2–4 AM. Services may be briefly unavailable.',
  },
  argTypes: {
    brand: { control: 'select', options: ['core', 'vibe', 'night'] },
  },
  decorators: [
    (Story, ctx) => (
      <div data-brand={(ctx.args as StoryArgs).brand} className="w-full">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<StoryArgs>

export const Default: Story = {}

export const WithDismiss: Story = {
  args: { onDismiss: () => {} },
}
