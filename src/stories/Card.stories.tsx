import type { Meta, StoryObj } from '@storybook/react'
import { Card, type CardProps } from '../components/Card'
import { Button } from '../components/Button'
import { Input } from '../components/Input'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = CardProps & { brand: Brand }

const meta: Meta<StoryArgs> = {
  title: 'Design System/Surfaces/Card',
  component: Card,
  args: { brand: 'core' },
  argTypes: {
    brand: { control: 'select', options: ['core', 'vibe', 'night'] },
  },
  decorators: [
    (Story, ctx) => (
      <div data-brand={(ctx.args as StoryArgs).brand} className="p-8 bg-brand-subtle min-h-screen">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<StoryArgs>

export const Default: Story = {
  args: {
    children: <p className="text-brand-foreground text-sm">Card content goes here.</p>,
  },
}

export const WithForm: Story = {
  render: () => (
    <Card className="max-w-sm">
      <div className="flex flex-col gap-4">
        <h2 className="text-brand-foreground font-semibold text-lg">Sign in</h2>
        <Input label="Email" placeholder="you@example.com" />
        <Input label="Password" type="password" placeholder="••••••••" />
        <Button variant="primary">Continue</Button>
      </div>
    </Card>
  ),
}
