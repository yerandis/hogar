
import type { ReactNode } from 'react'
import './card-list.css'

interface CardListProps<T> {
  items: T[]
  getKey: (item: T) => string
  renderItem: (item: T) => ReactNode
  ariaLabel: string
  emptyMessage?: string
  className?: string
}

export function CardList<T>({
  items,
  getKey,
  renderItem,
  ariaLabel,
  emptyMessage = 'No hay elementos para mostrar.',
  className = '',
}: CardListProps<T>) {
  if (items.length === 0) {
    return (
      <p className="hogar-card-list__empty" role="status">
        {emptyMessage}
      </p>
    )
  }

  return (
    <ul
      className={`hogar-card-list ${className}`}
      aria-label={ariaLabel}
    >
      {items.map((item) => (
        <li className="hogar-card-list__item" key={getKey(item)}>
          {renderItem(item)}
        </li>
      ))}
    </ul>
  )
}
