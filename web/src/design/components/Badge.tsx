import type { ReactNode } from 'react'
import './badge.css'

export type BadgeVariant = 'neutral' | 'category' | 'success' | 'warning' | 'error'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
}

export function Badge({
  children,
  variant = 'neutral',
}: BadgeProps) {
  return (
    <span className={`hogar-badge hogar-badge--${variant}`}>
      {children}
    </span>
  )
}

export type RequestStatus =
  | 'new'
  | 'review'
  | 'evaluation'
  | 'approved'
  | 'rejected'
  | 'closed'

const requestStatusLabels: Record<RequestStatus, string> = {
  new: 'Nueva',
  review: 'En revisión',
  evaluation: 'En evaluación',
  approved: 'Aprobada',
  rejected: 'Rechazada',
  closed: 'Cerrada',
}

interface StatusBadgeProps {
  status: RequestStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`hogar-badge hogar-status-badge hogar-status-badge--${status}`}
    >
      <span className="hogar-status-badge__indicator" aria-hidden="true" />
      {requestStatusLabels[status]}
    </span>
  )
}
