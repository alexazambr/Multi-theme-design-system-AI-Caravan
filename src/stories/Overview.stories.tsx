import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Alert } from '../components/Alert'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { EmptyState } from '../components/EmptyState'
import { Checkbox } from '../components/Checkbox'
import { Input } from '../components/Input'
import { Toggle } from '../components/Toggle'
import { BannerInline } from '../components/BannerInline'
import { BannerTop } from '../components/BannerTop'
import { Loading } from '../components/Loading'
import { Pagination } from '../components/Pagination'
import { SystemState } from '../components/SystemState'
import { StatCard } from '../components/StatCard'
import { Table } from '../components/Table'
import { Tabs } from '../components/Tabs'
import { Toast } from '../components/Toast'

function SectionCard({ title, count, children }: {
  title: string
  count: number
  children: React.ReactNode
}) {
  return (
    <div className="bg-brand-surface border border-[#e0e0e6] rounded-[12px] px-6 py-5 flex flex-col gap-5 font-brand">
      <div className="flex gap-2 items-center">
        <span className="text-[13px] font-semibold text-brand-foreground">{title}</span>
        <div className="bg-[#ededf1] rounded-[4px] h-5 w-6 flex items-center justify-center">
          <span className="text-[11px] font-medium text-brand-muted">{count}</span>
        </div>
      </div>
      <div className="h-px bg-[rgba(224,224,230,0.6)]" />
      {children}
    </div>
  )
}

function ItemLabel({ children }: { children: string }) {
  return (
    <span className="text-[11px] text-brand-muted font-brand">{children}</span>
  )
}

function Col({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 items-start shrink-0">
      <ItemLabel>{label}</ItemLabel>
      {children}
    </div>
  )
}

function SubLabel({ children }: { children: string }) {
  return (
    <span className="text-[11px] font-semibold text-brand-muted tracking-[0.066px] uppercase font-brand">
      {children}
    </span>
  )
}

function MiniDataChart() {
  const bars = [40, 55, 32, 72, 50, 62, 45]
  const labels = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  return (
    <div className="bg-brand-surface-raised border border-brand-border rounded-[8px] p-3.5 flex flex-col gap-1 font-brand">
      <div className="flex items-end gap-1.5 h-[72px]">
        {bars.map((h, i) => (
          <div
            key={i}
            className={`w-5 rounded-t-[3px] ${i === 3 ? 'bg-brand-primary' : 'bg-brand-secondary-background'}`}
            style={{ height: h }}
          />
        ))}
      </div>
      <div className="h-px bg-brand-border" />
      <div className="flex items-center gap-1.5">
        {labels.map((l, i) => (
          <div key={i} className="w-5 flex items-center justify-center">
            <span className="text-[10px] text-brand-muted">{l}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DataSectionHeader() {
  return (
    <div className="flex items-center gap-4 w-full font-brand">
      <div className="flex flex-col gap-0.5">
        <span className="text-[18px] font-semibold text-brand-foreground">Sales Overview</span>
        <span className="text-[13px] text-brand-muted">Last 30 days</span>
      </div>
      <div className="flex-1" />
      <div className="bg-brand-primary-subtle border border-brand-border rounded-[6px] px-3 py-1.5">
        <span className="text-[13px] text-brand-muted">View all →</span>
      </div>
    </div>
  )
}

const meta: Meta = {
  title: 'Design System/Overview/Components',
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className="bg-[#f5f5f7] p-10 min-h-screen font-brand">
        <Story />
      </div>
    ),
  ],
}
export default meta

export const Sheet: StoryObj = {
  name: 'Components Sheet',
  render: () => (
    <div className="flex flex-col gap-4 max-w-[860px]">
      <p className="text-[28px] font-bold text-brand-foreground mb-2">Components</p>

      {/* Navigation */}
      <SectionCard title="Navigation" count={2}>
        <div className="flex flex-col gap-4 items-start">
          <Col label="Tabs">
            <Tabs
              tabs={[
                { id: 'overview',   label: 'Overview' },
                { id: 'analytics',  label: 'Analytics' },
                { id: 'settings',   label: 'Settings' },
              ]}
            />
          </Col>
          <div className="flex flex-col gap-2 items-start w-full">
            <ItemLabel>Nav Bar</ItemLabel>
            <div className="flex items-center h-12 px-6 bg-brand-surface border border-brand-border rounded-[10px] w-full gap-2 font-brand">
              <div className="flex items-center gap-2 shrink-0">
                <div className="w-5 h-5 rounded-[4px] bg-brand-primary" />
                <span className="text-[14px] font-semibold text-brand-foreground">SYSTEM</span>
              </div>
              <div className="flex-1" />
              <div className="flex items-center gap-0.5">
                <div className="px-3 py-1.5 bg-brand-primary-subtle rounded-[8px]">
                  <span className="text-[14px] font-semibold text-brand-foreground">Overview</span>
                </div>
                <div className="px-3 py-1.5">
                  <span className="text-[14px] text-brand-muted">Analytics</span>
                </div>
                <div className="px-3 py-1.5">
                  <span className="text-[14px] text-brand-muted">Settings</span>
                </div>
              </div>
              <div className="flex-1" />
              <div className="bg-brand-primary text-brand-on-primary text-[14px] font-semibold px-4 py-2 rounded-[8px]">
                Get Started
              </div>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Action */}
      <SectionCard title="Action" count={5}>
        <div className="flex gap-4 items-start flex-wrap">
          <Col label="Primary">
            <Button variant="primary" size="sm">Primary</Button>
          </Col>
          <Col label="Secondary">
            <Button variant="secondary" size="sm">Secondary</Button>
          </Col>
          <Col label="Ghost">
            <Button variant="ghost" size="sm">Ghost</Button>
          </Col>
          <Col label="Danger">
            <Button variant="danger" size="sm">Danger</Button>
          </Col>
          <Col label="Disabled">
            <Button variant="primary" size="sm" disabled>Primary</Button>
          </Col>
        </div>
      </SectionCard>

      {/* Form */}
      <SectionCard title="Form" count={3}>
        <div className="flex gap-4 items-start flex-wrap">
          <Col label="Default">
            <div className="w-[140px]">
              <Input placeholder="Enter text…" />
            </div>
          </Col>
          <Col label="Focus">
            <div className="w-[140px]">
              <Input placeholder="Enter text…" className="!border-2 !border-brand-primary" />
            </div>
          </Col>
          <Col label="Error">
            <div className="w-[140px]">
              <Input placeholder="invalid@" error="Enter a valid email address." />
            </div>
          </Col>
        </div>
      </SectionCard>

      {/* Selection */}
      <SectionCard title="Selection" count={4}>
        <div className="flex gap-4 items-start flex-wrap">
          <Col label="Unchecked">
            <Checkbox>Checkbox label</Checkbox>
          </Col>
          <Col label="Checked">
            <Checkbox checked>Checkbox label</Checkbox>
          </Col>
          <Col label="Off">
            <Toggle>Toggle label</Toggle>
          </Col>
          <Col label="On">
            <Toggle checked>Toggle label</Toggle>
          </Col>
        </div>
      </SectionCard>

      {/* Feedback */}
      <SectionCard title="Feedback" count={11}>
        <div className="flex flex-col gap-5 items-start">
          <div className="flex gap-4 items-start flex-wrap">
            <Col label="Info">
              <Badge variant="neutral">Info</Badge>
            </Col>
            <Col label="Success">
              <Badge variant="success">Success</Badge>
            </Col>
            <Col label="Warning">
              <Badge variant="warning">Warning</Badge>
            </Col>
            <Col label="Error">
              <Badge variant="danger">Error</Badge>
            </Col>
            <Col label="Alert">
              <Alert variant="info" title="Info alert" className="w-[220px]">
                Something needs your attention.
              </Alert>
            </Col>
          </div>

          <div className="flex flex-col gap-2 items-start">
            <SubLabel>Feedback — Toast</SubLabel>
            <Toast variant="info" actionLabel="Install" className="w-[300px]">
              Update available — a new version is ready.
            </Toast>
          </div>
          <div className="flex flex-col gap-2 items-start">
            <SubLabel>Feedback — Loading</SubLabel>
            <div className="flex gap-5 items-start">
              <Loading variant="spinner" />
              <Loading variant="skeleton-card" />
              <Loading variant="progress-bar" label="Uploading…" value={68} />
            </div>
          </div>
          <div className="flex flex-col gap-2 items-start w-full">
            <SubLabel>Feedback — Banner</SubLabel>
            <div className="flex flex-col gap-3 w-full">
              <BannerTop onDismiss={() => {}}>
                Scheduled maintenance Sunday 2–4 AM. Services may be briefly unavailable.
              </BannerTop>
              <BannerInline title="New feature available" linkLabel="Learn more →" className="max-w-[480px]">
                Dark mode and custom themes are now live for all plans.
              </BannerInline>
            </div>
          </div>
          <div className="flex flex-col gap-2 items-start">
            <SubLabel>Feedback — Form</SubLabel>
            <div className="flex gap-4 items-start flex-wrap">
              <div className="w-[200px]">
                <Input label="Email address" defaultValue="invalid@" error="Enter a valid email address." />
              </div>
              <div className="flex flex-col gap-[5px]">
                <span className="text-[12px] font-semibold text-brand-foreground font-brand">Password</span>
                <div className="flex items-center px-3.5 py-2.5 bg-brand-surface border-[1.5px] border-brand-border rounded-[8px] w-[200px]">
                  <span className="text-[13px] text-brand-muted font-brand">••••••••</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-muted shrink-0" />
                  <span className="text-[12px] text-brand-muted font-brand">Must be at least 8 characters.</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 items-start">
            <SubLabel>Feedback — System State</SubLabel>
            <div className="flex gap-4 items-start flex-wrap">
              <SystemState variant="error"   title="Something went wrong" body="We couldn't load this. Try again." actionLabel="Retry"    className="w-[220px]" />
              <SystemState variant="success" title="All done!"            body="Your changes were saved."          actionLabel="Continue" className="w-[220px]" />
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Data */}
      <SectionCard title="Data" count={6}>
        <div className="flex flex-col gap-5 items-start">
          <div className="flex flex-col gap-2 items-start w-full">
            <SubLabel>Data — Table</SubLabel>
            <Table
              columns={[
                { key: 'name',   label: 'Name',   width: 220 },
                { key: 'status', label: 'Status', width: 120 },
                { key: 'role',   label: 'Role',   width: 140 },
                { key: 'joined', label: 'Joined', width: 160 },
              ]}
              rows={[
                { name: 'Alex Turner',  status: 'Active',   role: 'Designer', joined: 'Jan 2024' },
                { name: 'Casey Park',   status: 'Inactive', role: 'Engineer', joined: 'Mar 2024' },
                { name: 'Morgan Lee',   status: 'Active',   role: 'PM',       joined: 'Jun 2024' },
              ]}
            />
          </div>
          <div className="flex gap-4 items-start flex-wrap">
            <Col label="StatCard">
              <StatCard label="Active users" value="24,521" trend="↑ 12.5% vs last week" />
            </Col>
            <Col label="EmptyState">
              <EmptyState
                title="No data yet"
                description="Add a record to get started."
                action={<Button variant="primary" size="sm">Add record</Button>}
                className="w-[220px]"
              />
            </Col>
          </div>
          <div className="flex flex-col gap-2 items-start">
            <SubLabel>Data — Pagination</SubLabel>
            <Pagination total={4} current={2} />
          </div>
          <div className="flex flex-col gap-2 items-start">
            <SubLabel>Data — Chart</SubLabel>
            <MiniDataChart />
          </div>
          <div className="flex flex-col gap-2 items-start w-full">
            <SubLabel>Data — Section Header</SubLabel>
            <DataSectionHeader />
          </div>
        </div>
      </SectionCard>

      {/* Layout */}
      <SectionCard title="Layout" count={4}>
        <div className="flex gap-6 items-start flex-wrap">
          <div className="flex flex-col gap-2 items-start">
            <ItemLabel>Vertical</ItemLabel>
            <div className="flex flex-col gap-4">
              <div className="bg-brand-surface border border-brand-border rounded-[12px] overflow-hidden w-[280px] shadow-brand-sm">
                <div className="bg-brand-secondary-background h-[130px] w-full" />
                <div className="p-4 flex flex-col gap-2">
                  <span className="text-[11px] font-semibold tracking-[1.2px] text-brand-muted font-brand uppercase">FEATURED</span>
                  <span className="text-[17px] font-bold text-brand-foreground font-brand leading-tight">Design System Showcase</span>
                  <span className="text-[13px] text-brand-muted font-brand">A multi-brand token system that scales across</span>
                  <div className="h-px bg-brand-border" />
                  <span className="text-[13px] font-semibold text-brand-primary font-brand">Read more →</span>
                </div>
              </div>
              <div className="bg-brand-surface border border-brand-border rounded-[12px] overflow-hidden w-[240px] shadow-brand-sm">
                <div className="bg-brand-secondary-background h-[90px] w-full" />
                <div className="p-4 flex flex-col gap-1.5">
                  <span className="text-[15px] font-semibold text-brand-foreground font-brand">Card title</span>
                  <span className="text-[13px] text-brand-muted font-brand">Short description of this card.</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 items-start">
            <ItemLabel>Horizontal</ItemLabel>
            <div className="flex flex-col gap-4">
              <div className="bg-brand-surface border border-brand-border rounded-[12px] overflow-hidden w-[400px] h-[72px] relative shadow-brand-sm">
                <div className="absolute left-0 top-0 bottom-0 w-[100px] bg-brand-secondary-background rounded-l-[11px]" />
                <div className="absolute left-[100px] right-0 top-0 bottom-0 flex items-center px-4">
                  <span className="text-[14px] font-semibold text-brand-foreground font-brand">Card title</span>
                </div>
              </div>
              <div className="bg-brand-surface border border-brand-border rounded-[12px] overflow-hidden w-[400px] h-[120px] relative shadow-brand-sm">
                <div className="absolute left-0 top-0 bottom-0 w-[100px] bg-brand-secondary-background rounded-l-[11px]" />
                <div className="absolute left-[100px] right-0 top-0 bottom-0 flex flex-col justify-center px-4 gap-1.5">
                  <span className="text-[15px] font-semibold text-brand-foreground font-brand">Card title</span>
                  <span className="text-[13px] text-brand-muted font-brand">Short description of this card.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  ),
}
