import './pagination.css'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  disabled?: boolean
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  disabled = false,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null
  }

  const safePage = Math.min(Math.max(1, currentPage), totalPages)

  function getVisiblePages(): number[] {
    const pages = new Set<number>([
      1,
      totalPages,
      safePage,
      safePage - 1,
      safePage + 1,
    ])

    return [...pages]
      .filter((page) => page >= 1 && page <= totalPages)
      .sort((a, b) => a - b)
  }

  const visiblePages = getVisiblePages()

  return (
    <nav className="hogar-pagination" aria-label="Paginación">
      <button
        type="button"
        className="hogar-pagination__arrow"
        disabled={disabled || safePage === 1}
        onClick={() => onPageChange(safePage - 1)}
        aria-label="Página anterior"
      >
        Anterior
      </button>

      <div className="hogar-pagination__pages">
        {visiblePages.map((page, index) => {
          const previousPage = visiblePages[index - 1]
          const hasGap = previousPage !== undefined && page - previousPage > 1

          return (
            <span className="hogar-pagination__item" key={page}>
              {hasGap && (
                <span className="hogar-pagination__ellipsis" aria-hidden="true">
                  …
                </span>
              )}

              <button
                type="button"
                className="hogar-pagination__page"
                disabled={disabled}
                aria-current={page === safePage ? 'page' : undefined}
                aria-label={`Página ${page}`}
                onClick={() => onPageChange(page)}
              >
                {page}
              </button>
            </span>
          )
        })}
      </div>

      <button
        type="button"
        className="hogar-pagination__arrow"
        disabled={disabled || safePage === totalPages}
        onClick={() => onPageChange(safePage + 1)}
        aria-label="Página siguiente"
      >
        Siguiente
      </button>
    </nav>
  )
}