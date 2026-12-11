import type { TextareaHTMLAttributes } from 'react'
import './textarea.css'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean
}

export function Textarea({
  hasError = false,
  className = '',
  ...props
}: TextareaProps) {
  return (
    <textarea
      {...props}
      aria-invalid={hasError || undefined}
      className={`hogar-textarea ${hasError ? 'hogar-textarea--error' : ''} ${className}`}
    />
  )
}