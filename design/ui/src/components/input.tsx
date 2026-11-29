'use client'

import * as React from 'react'

import { cn } from '../lib/utils'

const TEXT_LIKE_TYPES = new Set(['text', 'search', 'email', 'tel', 'url'])

export type InputProps = React.ComponentProps<'input'> & {
  autoLowercase?: boolean
}

function shouldRewriteToLowercase(
  type: React.HTMLInputTypeAttribute | undefined,
  autoLowercase: boolean,
) {
  if (!autoLowercase) {
    return false
  }

  if (type == null || type === '') {
    return true
  }

  return TEXT_LIKE_TYPES.has(type)
}

function rewriteToLowercase(event: { target: EventTarget | null }) {
  const target = event.target
  if (!(target instanceof HTMLInputElement)) {
    return
  }

  target.value = target.value.toLowerCase()
}

function Input({
  className,
  type,
  autoLowercase = true,
  onChange,
  onInput,
  ...props
}: InputProps) {
  const rewrite = shouldRewriteToLowercase(type, autoLowercase)

  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'h-9 w-full min-w-0 rounded-md border border-border bg-card px-3 text-[13px] font-medium tracking-[0.02em] lowercase text-foreground shadow-none outline-none transition-colors duration-200 ease-out',
        'placeholder:text-muted-foreground',
        'focus-visible:border-foreground',
        'aria-invalid:border-destructive',
        'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
        'file:border-0 file:bg-transparent file:text-[13px] file:font-medium file:text-foreground',
        className,
      )}
      {...props}
      onChange={(event) => {
        if (rewrite) {
          rewriteToLowercase(event)
        }
        onChange?.(event)
      }}
      onInput={(event) => {
        if (rewrite) {
          rewriteToLowercase(event)
        }
        onInput?.(event)
      }}
    />
  )
}

export { Input }
