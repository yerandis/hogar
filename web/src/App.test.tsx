import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { es } from './i18n/es'

describe('App', () => {
  it('renders the product name and tagline from the i18n module', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: es.app.name })).toBeInTheDocument()
    expect(screen.getByText(es.app.tagline)).toBeInTheDocument()
  })
})
