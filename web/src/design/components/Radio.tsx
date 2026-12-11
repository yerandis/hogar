import type { InputHTMLAttributes } from 'react'
import './selection-controls.css'

interface RadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
  description?: string
}

export function Radio({
  label,
  description,
  id,
  className = '',
  ...props
}: RadioProps) {
  const generatedId = id ?? `radio-${label.toLowerCase().replace(/\s+/g, '-')}`
  const descriptionId = `${generatedId}-description`

  return (
    <label className={`hogar-choice ${className}`} htmlFor={generatedId}>
      <input
        {...props}
        id={generatedId}
        type="radio"
        className="hogar-choice__input"
        aria-describedby={
          description ? descriptionId : props['aria-describedby']
        }
      />

      <span className="hogar-choice__indicator hogar-choice__indicator--radio">
        <span />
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