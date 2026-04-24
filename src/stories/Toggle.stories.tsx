import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Toggle, type ToggleProps } from '../components/Toggle'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = ToggleProps & { brand: Brand }

const meta: Meta<StoryArgs> = {
  title: 'Design System/Selection/Toggle',
  component: Toggle,
  args: { brand: 'core', checked: false, children: 'Toggle label' },
  argTypes: {
    brand:   { control: 'select', options: ['core', 'vibe', 'night'] },
    checked: { control: 'boolean' },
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

export const Off: Story = { args: { checked: false } }

export const On: Story = { args: { checked: true } }

export const Disabled: Story = { args: { checked: false, disabled: true } }

export const Interactive: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(args.checked ?? false)
    return (
      <Toggle checked={checked} onChange={setChecked}>
        {String(args.children ?? 'Toggle label')}
      </Toggle>
    )
  },
}

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Toggle checked={false}>Off</Toggle>
      <Toggle checked={true}>On</Toggle>
      <Toggle checked={false} disabled>Disabled</Toggle>
    </div>
  ),
}
