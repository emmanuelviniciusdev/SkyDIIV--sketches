import * as React from 'react'

import { cn } from '../lib/utils'

/** Same 8-phase chase as Spinner. */
const PIXEL_TICK_PHASES = 8
const PIXEL_TICK_DURATION_S = 0.8
/** Covers a content column at h-3 (12px) cells. */
const PIXEL_BAR_CELLS = 96
/** Frozen spinner-pixel-tick opacities (one frame of the 8-phase chase). */
const STATIC_TICK_OPACITY = [1, 0.7, 0.42, 0.2, 0.2, 0.2, 0.2, 0.2] as const

function Skeleton({
  className,
  barIndex = 0,
  animated = true,
  ...props
}: React.ComponentProps<'svg'> & {
  /** Odd indexes chase the opposite direction so stacked bars do not pulse together. */
  barIndex?: number
  animated?: boolean
}) {
  const reverse = barIndex % 2 === 1

  return (
    <svg
      data-slot="skeleton"
      viewBox={`0 0 ${PIXEL_BAR_CELLS} 1`}
      preserveAspectRatio="xMinYMid slice"
      shapeRendering="crispEdges"
      fill="currentColor"
      aria-hidden
      className={cn(
        'skeleton-pixel h-3 w-full max-w-full min-w-0',
        animated && 'spinner-pixel',
        className,
      )}
      {...props}
    >
      {Array.from({ length: PIXEL_BAR_CELLS }, (_, index) => {
        const phaseIndex = reverse ? PIXEL_BAR_CELLS - 1 - index : index
        const phase = phaseIndex % PIXEL_TICK_PHASES

        return (
          <rect
            key={index}
            data-tick={animated ? true : undefined}
            x={index}
            y={0}
            width={1}
            height={1}
            opacity={animated ? undefined : STATIC_TICK_OPACITY[phase]}
            style={
              animated
                ? { animationDelay: `${(-phaseIndex * PIXEL_TICK_DURATION_S) / PIXEL_TICK_PHASES}s` }
                : undefined
            }
          />
        )
      })}
    </svg>
  )
}

export { Skeleton }
