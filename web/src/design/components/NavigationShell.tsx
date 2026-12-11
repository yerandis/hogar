
import { useId, type ReactNode } from 'react'
import './navigation-shell.css'

interface NavigationShellProps {
  brand: ReactNode
  children: ReactNode
  navigation?: ReactNode
  actions?: ReactNode
  footer?: ReactNode
  variant?: 'public' | 'admin'
}

export function NavigationShell({
  brand,
  children,
  navigation,
  actions,
  footer,
  variant = 'public',
}: NavigationShellProps) {
  const mainId = useId()

  return (
    <div className={`hogar-shell hogar-shell--${variant}`}>
      <a className="hogar-shell__skip-link" href={`#${mainId}`}>
        Saltar al contenido
      </a>

      <header className="hogar-shell__header">
        <div className="hogar-shell__header-inner">
          <div className="hogar-shell__brand">
            {brand}
          </div>

          {navigation && (
            <nav
              className="hogar-shell__navigation"
              aria-label="Navegación principal"
            >
              {navigation}
            </nav>
          )}

          {actions && (
            <div className="hogar-shell__actions">
              {actions}
            </div>
          )}
        </div>
      </header>

      <main id={mainId} className="hogar-shell__main">
        {children}
      </main>

      {footer && (
        <footer className="hogar-shell__footer">
          {footer}
        </footer>
      )}
    </div>
  )
}
