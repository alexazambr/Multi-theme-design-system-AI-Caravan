import type { Meta, StoryObj } from '@storybook/react'
import { Input, type InputProps } from '../components/Input'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = InputProps & { brand: Brand }

const meta: Meta<StoryArgs> = {
  title: 'Design System/Forms/Input',
  component: Input,
  args: { brand: 'core', label: 'Email', placeholder: 'you@example.com' },
  argTypes: {
    brand: { control: 'select', options: ['core', 'vibe', 'night'] },
  },
  decorators: [
    (Story, ctx) => (
      <div data-brand={(ctx.args as StoryArgs).brand} className="p-8 bg-brand-surface max-w-sm">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<StoryArgs>

export const Default: Story   = {}
export const WithError: Story = { args: { error: 'This field is required' } }
export const Disabled: Story  = { args: { disabled: true, value: 'Read-only value' } }
