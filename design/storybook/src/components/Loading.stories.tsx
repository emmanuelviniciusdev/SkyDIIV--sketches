import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, within } from 'storybook/test'

import {
  Card,
  LoadingEarth,
  Skeleton,
  Spinner,
} from '@emmanuelviniciusdev/skydiiv-ui'

const meta = {
  title: 'Feedback/Loading',
  component: Spinner,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
    },
  },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    size: 'default',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('status', { name: 'loading...' })).toBeVisible()
    await expect(canvasElement.querySelector('[data-slot="spinner"]')).toBeTruthy()
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Spinner size="sm" />
      <Spinner size="default" />
      <Spinner size="lg" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-slot="spinner"]').length).toBe(3)
  },
}

export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Spinner />
      <span aria-hidden className="text-[13px] font-medium tracking-[0.02em] text-muted-foreground">
        loading...
      </span>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('status', { name: 'loading...' })).toBeVisible()
  },
}

export const OnCard: Story = {
  render: () => (
    <Card className="flex h-48 w-72 items-center justify-center">
      <Spinner size="lg" />
    </Card>
  ),
}

export const Earth: Story = {
  render: () => <LoadingEarth />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('status', { name: 'loading...' })).toBeVisible()
    await expect(canvasElement.querySelector('img')).toBeTruthy()
  },
}

export const Bars: Story = {
  parameters: {
    layout: 'padded',
  },
  render: () => (
    <div
      className="w-full max-w-2xl"
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="loading..."
    >
      <Skeleton barIndex={0} className="mb-8 w-32" />
      <div className="space-y-3">
        <Skeleton barIndex={1} className="w-full" />
        <Skeleton barIndex={2} className="w-5/6" />
        <Skeleton barIndex={3} className="w-4/6" />
      </div>
      <div className="mt-8 space-y-3">
        <Skeleton barIndex={4} className="w-2/5" />
        <Skeleton barIndex={5} className="w-full" />
        <Skeleton barIndex={6} className="w-5/6" />
        <Skeleton barIndex={7} className="w-2/3" />
      </div>
      <div className="mt-8 space-y-3">
        <Skeleton barIndex={8} className="w-1/3" />
        <Skeleton barIndex={9} className="w-full" />
        <Skeleton barIndex={10} className="w-3/4" />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('status', { name: 'loading...' })).toBeVisible()
    const bars = canvasElement.querySelectorAll('[data-slot="skeleton"]')
    await expect(bars).toHaveLength(11)
    const evenFirst = bars[0]?.querySelector('[data-tick]') as HTMLElement
    const oddFirst = bars[1]?.querySelector('[data-tick]') as HTMLElement
    await expect(evenFirst.style.animationDelay).not.toEqual(oddFirst.style.animationDelay)
  },
}

export const Still: Story = {
  parameters: {
    layout: 'padded',
  },
  render: () => (
    <div className="w-full max-w-2xl space-y-3" role="status" aria-label="loading...">
      <Skeleton animated={false} barIndex={0} />
      <Skeleton animated={false} barIndex={1} className="w-5/6" />
      <Skeleton animated={false} barIndex={2} className="w-2/3" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const bars = canvasElement.querySelectorAll('[data-slot="skeleton"]')
    await expect(bars).toHaveLength(3)
    await expect(bars[0]?.querySelector('[data-tick]')).toBeNull()
    await expect(bars[0]?.querySelector('rect')).toHaveAttribute('opacity', '1')
  },
}
