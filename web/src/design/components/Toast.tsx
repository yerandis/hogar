
import type { ReactNode } from 'react'
import './toast.css'

export type ToastVariant = 'success' | 'error' | 'warning' | 'info'

interface ToastProps {
  variant?: ToastVariant
  title?: string
  message: ReactNode
  onDismiss?: () => void
  dismissLabel?: string
  className?: string
}

const variantSymbols: Record<ToastVariant, string> = {
  success: '✓',
  error: '×',
  warning: '!',
  info: 'i',
}

export function Toast({
  variant = 'info',
  title,
  message,
  onDismiss,
  dismissLabel = 'Cerrar notificación',
  className = '',
}: ToastProps) {
  const role = variant === 'error' ? 'alert' : 'status'

  return (
    <div
      className={[
        'hogar-toast',
        `hogar-toast--${variant}`,
        className,
      ].filter(Boolean).join(' ')}
      role={role}
      aria-atomic="true"
    >
      <span className="hogar-toast__symbol" aria-hidden="true">
        {variantSymbols[variant]}
      </span>

      <div className="hogar-toast__content">
        {title && (
          <p className="hogar-toast__title">{title}</p>
        )}

        <div className="hogar-toast__message">
          {message}
        </div>
      </div>

      {onDismiss && (
        <button
          type="button"
          className="hogar-toast__close"
          aria-label={dismissLabel}
          onClick={onDismiss}
        >
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  )
}
