import { useState, type KeyboardEvent, type ReactNode } from 'react'
import './tabs.css'

export interface TabItem {
  id: string
  label: string
  content: ReactNode
  disabled?: boolean
}

interface TabsProps {
  items: TabItem[]
  defaultValue?: string
  value?: string
  onChange?: (value: string) => void
  ariaLabel: string
}

export function Tabs({
  items,
  defaultValue,
  value,
  onChange,
  ariaLabel,
}: TabsProps) {
  const firstEnabled = items.find((item) => !item.disabled)?.id ?? ''
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? firstEnabled,
  )

  const activeValue = value ?? internalValue
  const activeItem = items.find((item) => item.id === activeValue && !item.disabled)
    ?? items.find((item) => !item.disabled)

  function selectTab(id: string) {
    if (value === undefined) {
      setInternalValue(id)
    }

    onChange?.(id)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const enabledItems = items.filter((item) => !item.disabled)
    const currentIndex = enabledItems.findIndex(
      (item) => item.id === event.currentTarget.dataset.tabId,
    )

    let nextIndex: number | undefined

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (currentIndex + 1) % enabledItems.length
        break
      case 'ArrowLeft':
        nextIndex = (currentIndex - 1 + enabledItems.length) % enabledItems.length
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = enabledItems.length - 1
        break
      default:
        return
    }

    event.preventDefault()

    const nextItem = enabledItems[nextIndex]
    if (!nextItem) return

    selectTab(nextItem.id)

    const tabList = event.currentTarget.parentElement
    const nextButton = tabList?.querySelector<HTMLButtonElement>(
      `[data-tab-id="${nextItem.id}"]`,
    )
    nextButton?.focus()
  }

  if (!activeItem) return null

  return (
    <div className="hogar-tabs">
      <div
        className="hogar-tabs__list"
        role="tablist"
        aria-label={ariaLabel}
      >
        {items.map((item) => {
          const selected = item.id === activeItem.id

          return (
            <button
              key={item.id}
              id={`tab-${item.id}`}
              type="button"
              role="tab"
              data-tab-id={item.id}
              aria-selected={selected}
              aria-controls={`panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              className="hogar-tabs__tab"
              onClick={() => selectTab(item.id)}
              onKeyDown={handleKeyDown}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      <div
        id={`panel-${activeItem.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeItem.id}`}
        tabIndex={0}
        className="hogar-tabs__panel"
      >
        {activeItem.content}
      </div>
    </div>
  )
}