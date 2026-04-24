import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { BannerInline, type BannerInlineProps } from '../components/BannerInline'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = BannerInlineProps & { brand: Brand }

const meta: Meta<StoryArgs> = {
  title: 'Design System/Feedback/BannerInline',
  component: BannerInline,
  args: {
    brand: 'core',
    title: 'New feature available',
    children: 'Dark mode and custom themes are now live for all plans.',
    linkLabel: 'Learn more →',
  },
  argTypes: {
    brand: { control: 'select', options: ['core', 'vibe', 'night'] },
  },
  decorators: [
    (Story, ctx) => (
      <div data-brand={(ctx.args as StoryArgs).brand} className="p-4 bg-brand-subtle max-w-[500px]">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<StoryArgs>

export const Default: Story = {}

export const WithoutLink: Story = { args: { linkLabel: undefined } }
