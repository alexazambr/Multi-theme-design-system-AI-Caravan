import type { Meta, StoryObj } from '@storybook/react'
import { Button, type ButtonProps } from '../components/Button'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = ButtonProps & { brand: Brand }

const meta: Meta<StoryArgs> = {
  title: 'Design System/Actions/Button',
  component: Button,
  args: { brand: 'core', children: 'Button', variant: 'primary', size: 'md' },
  argTypes: {
    brand:   { control: 'select', options: ['core', 'vibe', 'night'] },
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size:    { control: 'select', options: ['sm', 'md', 'lg'] },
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

export const Primary: Story   = { args: { variant: 'primary' } }
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Ghost: Story     = { args: { variant: 'ghost' } }
export const Danger: Story    = { args: { variant: 'danger' } }

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      {(['primary', 'secondary', 'ghost', 'danger'] as const).map((v) => (
        <Button key={v} variant={v}>
          {v.charAt(0).toUpperCase() + v.slice(1)}
        </Button>
      ))}
    </div>
  ),
}
