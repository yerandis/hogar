import type { ReactNode } from 'react'
import './selectable-row.css'

interface SelectableRowProps {
  control: ReactNode
  children: ReactNode
  selected?: boolean
  disabled?: boolean
  className?: string
}

export function SelectableRow({
  control,
  children,
  selected = false,
  disabled = false,
  className = '',
}: SelectableRowProps) {
  return (
    <div
      className={[
        'hogar-selectable-row',
        selected && 'hogar-selectable-row--selected',
        disabled && 'hogar-selectable-row--disabled',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-disabled={disabled || undefined}
    >
      <div className="hogar-selectable-row__control">{control}</div>

      <div className="hogar-selectable-row__content">
        {children}
      </div>
    </div>
  )
}