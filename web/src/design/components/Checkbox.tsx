import type { InputHTMLAttributes } from 'react'
import './selection-controls.css'

interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
  description?: string
}

export function Checkbox({
  label,
  description,
  id,
  className = '',
  ...props
}: CheckboxProps) {
  const generatedId = id ?? `checkbox-${label.toLowerCase().replace(/\s+/g, '-')}`
  const descriptionId = `${generatedId}-description`

  return (
    <label className={`hogar-choice ${className}`} htmlFor={generatedId}>
      <input
        {...props}
        id={generatedId}
        type="checkbox"
        className="hogar-choice__input"
        aria-describedby={
          description ? descriptionId : props['aria-describedby']
        }
      />

      <span className="hogar-choice__indicator hogar-choice__indicator--checkbox">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m3 8 3.2 3.2L13 4.5" />
        </svg>
      </span>

      <span className="hogar-choice__content">
        <span className="hogar-choice__label">{label}</span>

        {description && (
          <span id={descriptionId} className="hogar-choice__description">
            {description}
          </span>
        )}
      </span>
    </label>
  )
}