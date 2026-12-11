import type { ReactNode } from 'react'
import './table.css'

export interface TableColumn<T> {
  key: string
  header: string
  render: (row: T) => ReactNode
  align?: 'left' | 'center' | 'right'
}

interface TableProps<T> {
  columns: TableColumn<T>[]
  rows: T[]
  rowKey: (row: T) => string
  emptyMessage?: string
  caption: string
}

export function Table<T>({
  columns,
  rows,
  rowKey,
  emptyMessage = 'No hay información para mostrar.',
  caption,
}: TableProps<T>) {
  return (
    <div className="hogar-table-wrapper">
      <table className="hogar-table">
        <caption className="hogar-table__caption">
          {caption}
        </caption>

        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={`hogar-table__cell hogar-table__cell--${column.align ?? 'left'}`}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.length > 0 ? (
            rows.map((row) => (
              <tr key={rowKey(row)}>
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`hogar-table__cell hogar-table__cell--${column.align ?? 'left'}`}
                  >
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                className="hogar-table__empty"
                colSpan={columns.length}
              >
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}