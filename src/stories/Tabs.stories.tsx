import type { Meta, StoryObj } from '@storybook/react'
import { Tabs, type TabsProps } from '../components/Tabs'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = TabsProps & { brand: Brand }

const SAMPLE_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'activity', label: 'Activity' },
  { id: 'settings', label: 'Settings' },
]

const meta: Meta<StoryArgs> = {
  title: 'Design System/Navigation/Tabs',
  component: Tabs,
  args: { brand: 'core', tabs: SAMPLE_TABS },
  argTypes: {
    brand: { control: 'select', options: ['core', 'vibe', 'night'] },
  },
  decorators: [
    (Story, ctx) => (
      <div data-brand={(ctx.args as StoryArgs).brand} className="p-4 bg-brand-surface">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<StoryArgs>

export const Default: Story = {}

export const TwoTabs: Story = {
  args: { tabs: [{ id: 'list', label: 'List' }, { id: 'grid', label: 'Grid' }] },
}

export const ManyTabs: Story = {
  args: {
    tabs: [
      { id: 'all',         label: 'All' },
      { id: 'open',        label: 'Open' },
      { id: 'in-progress', label: 'In Progress' },
      { id: 'done',        label: 'Done' },
      { id: 'archived',    label: 'Archived' },
    ],
  },
}
