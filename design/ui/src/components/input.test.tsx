import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'

import { Input, type InputProps } from './input'
import { Label } from './label'

function ControlledInput({
  initialValue = '',
  ...props
}: Omit<InputProps, 'value' | 'onChange'> & { initialValue?: string }) {
  const [value, setValue] = useState(initialValue)

  return (
    <Input
      aria-label="field"
      {...props}
      value={value}
      onChange={(event) => setValue(event.target.value)}
    />
  )
}

describe('Input', () => {
  it('associates with a label', () => {
    render(
      <div>
        <Label htmlFor="email">email</Label>
        <Input id="email" placeholder="name@skydiiv.space" />
      </div>,
    )

    expect(screen.getByLabelText('email')).toHaveAttribute('placeholder', 'name@skydiiv.space')
  })

  it('stores typed values in lowercase', async () => {
    const user = userEvent.setup()
    render(<ControlledInput />)

    const input = screen.getByLabelText('field')
    await user.type(input, 'Ada Lovelace')

    expect(input).toHaveValue('ada lovelace')
    expect(input).not.toHaveAttribute('autolowercase')
  })

  it('stores pasted values in lowercase', async () => {
    const user = userEvent.setup()
    render(<ControlledInput />)

    const input = screen.getByLabelText('field')
    await user.click(input)
    await user.paste('Office Weekdays')

    expect(input).toHaveValue('office weekdays')
  })

  it('keeps original case when autoLowercase is false', async () => {
    const user = userEvent.setup()
    render(<ControlledInput autoLowercase={false} />)

    const input = screen.getByLabelText('field')
    await user.type(input, 'AbC-key')

    expect(input).toHaveValue('AbC-key')
  })

  it('lowercases by default when autoLowercase is omitted', async () => {
    const user = userEvent.setup()
    render(<ControlledInput />)

    const input = screen.getByLabelText('field')
    await user.type(input, 'Ada')

    expect(input).toHaveValue('ada')
  })

  it('does not lowercase password values when autoLowercase is default', async () => {
    const user = userEvent.setup()
    render(<ControlledInput type="password" />)

    const input = screen.getByLabelText('field')
    await user.type(input, 'AbC-key')

    expect(input).toHaveValue('AbC-key')
  })

  it('does not lowercase file inputs when autoLowercase is default', async () => {
    const user = userEvent.setup()
    render(<Input type="file" aria-label="upload" />)

    const file = new File(['hello'], 'Ada.txt', { type: 'text/plain' })
    const input = screen.getByLabelText('upload')
    await user.upload(input, file)

    const uploaded = (input as HTMLInputElement).files?.[0]
    expect(uploaded?.name).toBe('Ada.txt')
  })
})
