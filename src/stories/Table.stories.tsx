import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Table, type TableProps } from '../components/Table'

type Brand = 'core' | 'vibe' | 'night'
type StoryArgs = TableProps & { brand: Brand }

const COLUMNS = [
  { key: 'name',   label: 'Name',   width: 220 },
  { key: 'status', label: 'Status', width: 120 },
  { key: 'role',   label: 'Role',   width: 140 },
  { key: 'joined', label: 'Joined', width: 160 },
]

const ROWS = [
  { name: 'Alex Turner',  status: 'Active',   role: 'Designer', joined: 'Jan 2024' },
  { name: 'Casey Park',   status: 'Inactive', role: 'Engineer', joined: 'Mar 2024' },
  { name: 'Morgan Lee',   status: 'Active',   role: 'PM',       joined: 'Jun 2024' },
]

const meta: Meta<StoryArgs> = {
  title: 'Design System/Data/Table',
  component: Table,
  args: { brand: 'core', columns: COLUMNS, rows: ROWS },
  argTypes: {
    brand: { control: 'select', options: ['core', 'vibe', 'night'] },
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

export const Default: Story = {}

export const Empty: Story = { args: { rows: [] } }
