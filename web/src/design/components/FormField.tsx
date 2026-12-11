import type { ReactNode } from 'react'
import './form-field.css'

interface FormFieldProps {
  id: string
  label: string
  hint?: string
  error?: string
  required?: boolean
  children: ReactNode
}

export function FormField({
  id,
  label,
  hint,
  error,
  required = false,
  children,
}: FormFieldProps) {
  const descriptionId = `${id}-description`
  const errorId = `${id}-error`

  return (
    <div className="hogar-form-field">
      <label className="hogar-form-field__label" htmlFor={id}>
        {label}
        {required && (
          <span className="hogar-form-field__required" aria-hidden="true">
            {' '}*
          </span>
        )}
      </label>

      {children}

      {hint && !error && (
        <p
          id={descriptionId}
          className="hogar-form-field__hint"
        >
          {hint}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          className="hogar-form-field__error"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  )
}