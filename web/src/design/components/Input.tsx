import type { InputHTMLAttributes } from 'react'
import './input.css'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean
}

export function Input({
  hasError = false,
  className = '',
  ...props
}: InputProps) {
  return (
    <input
      {...props}
      aria-invalid={hasError || undefined}
      className={`hogar-input ${hasError ? 'hogar-input--error' : ''} ${className}`}
    />
  )
}