
import { useEffect, useId, useRef, type ReactNode } from 'react'
import './dialog.css'

interface DialogProps {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
  footer?: ReactNode
  closeLabel?: string
  size?: 'sm' | 'md' | 'lg'
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  closeLabel = 'Cerrar',
  size = 'md',
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  function handleNativeClose() {
    if (open) {
      onClose()
    }
  }

  function handleBackdropClick(
    event: React.MouseEvent<HTMLDialogElement>,
  ) {
    const dialog = event.currentTarget

    if (event.target !== dialog) return

    const rect = dialog.getBoundingClientRect()

    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom

    if (clickedOutside) {
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className={`hogar-dialog hogar-dialog--${size}`}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onClose={handleNativeClose}
      onClick={handleBackdropClick}
    >
      <div className="hogar-dialog__header">
        <div className="hogar-dialog__heading">
          <h2 id={titleId} className="hogar-dialog__title">
            {title}
          </h2>

          {description && (
            <p
              id={descriptionId}
              className="hogar-dialog__description"
            >
              {description}
            </p>
          )}
        </div>

        <button
          type="button"
          className="hogar-dialog__close"
          aria-label={closeLabel}
          onClick={onClose}
        >
          <span aria-hidden="true">&times;</span>
        </button>
      </div>

      <div className="hogar-dialog__body">
        {children}
      </div>

      {footer && (
        <div className="hogar-dialog__footer">
          {footer}
        </div>
      )}
    </dialog>
  )
}
