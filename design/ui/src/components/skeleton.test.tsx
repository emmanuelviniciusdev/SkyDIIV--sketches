import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Skeleton } from './skeleton'

const CELLS = 96

describe('Skeleton', () => {
  it('renders a chasing pixel bar', () => {
    const { container } = render(<Skeleton />)
    const bar = container.querySelector('[data-slot="skeleton"]')

    expect(bar).toBeTruthy()
    expect(bar).toHaveAttribute('aria-hidden', 'true')
    expect(bar).toHaveAttribute('viewBox', `0 0 ${CELLS} 1`)
    expect(bar).toHaveAttribute('preserveAspectRatio', 'xMinYMid slice')
    expect(bar).toHaveClass('skeleton-pixel', 'spinner-pixel', 'h-3', 'w-full', 'max-w-full', 'min-w-0')
    expect(bar?.querySelectorAll('[data-tick]')).toHaveLength(CELLS)
    expect(bar?.querySelector('[data-tick]')).toHaveStyle({ animationDelay: '0s' })
  })

  it('reverses the chase on odd bars', () => {
    const { container } = render(
      <>
        <Skeleton barIndex={0} />
        <Skeleton barIndex={1} />
      </>,
    )
    const bars = container.querySelectorAll('[data-slot="skeleton"]')
    const evenFirst = bars[0]?.querySelector('[data-tick]') as HTMLElement
    const oddFirst = bars[1]?.querySelector('[data-tick]') as HTMLElement

    expect(evenFirst.style.animationDelay).toBe('0s')
    expect(oddFirst.style.animationDelay).toBe('-9.5s')
  })

  it('holds one frame when animation is off', () => {
    const { container } = render(<Skeleton animated={false} />)
    const bar = container.querySelector('[data-slot="skeleton"]')
    const cells = bar?.querySelectorAll('rect') ?? []

    expect(bar).toHaveClass('skeleton-pixel', 'h-3', 'w-full', 'max-w-full')
    expect(bar).not.toHaveClass('spinner-pixel')
    expect(bar?.querySelector('[data-tick]')).toBeNull()
    expect(cells).toHaveLength(CELLS)
    expect(cells[0]).toHaveAttribute('opacity', '1')
    expect(cells[1]).toHaveAttribute('opacity', '0.7')
    expect(cells[2]).toHaveAttribute('opacity', '0.42')
    expect(cells[3]).toHaveAttribute('opacity', '0.2')
  })

  it('freezes the reversed frame on an odd still bar', () => {
    const { container } = render(<Skeleton barIndex={1} animated={false} />)
    const cells = container.querySelectorAll('rect')

    expect(cells[0]).toHaveAttribute('opacity', '0.2')
    expect(cells[CELLS - 1]).toHaveAttribute('opacity', '1')
  })

  it('lets a later height replace the default', () => {
    const { container } = render(<Skeleton className="h-2.5 w-16" />)
    const bar = container.querySelector('[data-slot="skeleton"]')

    expect(bar).toHaveClass('h-2.5', 'w-16', 'max-w-full')
    expect(bar).not.toHaveClass('h-3', 'w-full')
  })
})
