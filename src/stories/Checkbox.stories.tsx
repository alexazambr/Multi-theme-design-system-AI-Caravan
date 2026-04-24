import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Checkbox, type CheckboxProps } from '../components/Checkbox'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = CheckboxProps & { brand: Brand }

const meta: Meta<StoryArgs> = {
  title: 'Design System/Selection/Checkbox',
  component: Checkbox,
  args: { brand: 'core', checked: false, children: 'Checkbox label' },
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

export const Unchecked: Story = { args: { checked: false } }

export const Checked: Story = { args: { checked: true } }

export const Disabled: Story = { args: { checked: false, disabled: true } }

export const Interactive: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(args.checked ?? false)
    return (
      <Checkbox checked={checked} onChange={setChecked}>
        {String(args.children ?? 'Checkbox label')}
      </Checkbox>
    )
  },
}

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Checkbox checked={false}>Unchecked</Checkbox>
      <Checkbox checked={true}>Checked</Checkbox>
      <Checkbox checked={false} disabled>Disabled</Checkbox>
    </div>
  ),
}
