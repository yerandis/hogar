import type { SelectHTMLAttributes } from 'react'
import './select.css'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean
}

export function Select({
  hasError = false,
  className = '',
  children,
  ...props
}: SelectProps) {
  return (
    <select
      {...props}
      aria-invalid={hasError || undefined}
      className={`hogar-select ${hasError ? 'hogar-select--error' : ''} ${className}`}
    >
      {children}
    </select>
  )
}