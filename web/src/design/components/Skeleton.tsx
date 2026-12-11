
import './skeleton.css'

interface SkeletonProps {
  variant?: 'text' | 'circle' | 'rect'
  count?: number
  width?: string
  height?: string
  className?: string
}

export function Skeleton({
  variant = 'text',
  count = 1,
  width,
  height,
  className = '',
}: SkeletonProps) {
  const safeCount = Math.max(1, Math.floor(count))

  return (
    <div
      className={[
        'hogar-skeleton-group',
        className,
      ].filter(Boolean).join(' ')}
      role="status"
      aria-label="Cargando contenido"
    >
      {Array.from({ length: safeCount }, (_, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={[
            'hogar-skeleton',
            `hogar-skeleton--${variant}`,
            variant === 'text' && index === safeCount - 1
              ? 'hogar-skeleton--last-line'
              : '',
          ].filter(Boolean).join(' ')}
          style={{
            ...(width ? { width } : {}),
            ...(height ? { height } : {}),
          }}
        />
      ))}
    </div>
  )
}
