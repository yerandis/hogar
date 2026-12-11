import type { ReactNode } from 'react'
import './empty-state.css'

interface EmptyStateProps {
  title: string
  description: string
  action?: ReactNode
  illustration?: ReactNode
}

export function EmptyState({
  title,
  description,
  action,
  illustration,
}: EmptyStateProps) {
  return (
    <section className="hogar-empty-state" aria-labelledby="empty-state-title">
      {illustration && (
        <div className="hogar-empty-state__illustration" aria-hidden="true">
          {illustration}
        </div>
      )}

      <h2 id="empty-state-title" className="hogar-empty-state__title">
        {title}
      </h2>

      <p className="hogar-empty-state__description">
        {description}
      </p>

      {action && (
        <div className="hogar-empty-state__action">
          {action}
        </div>
      )}
    </section>
  )
}