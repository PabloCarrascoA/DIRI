import { afterEach, assert, describe, expect, it } from 'vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

afterEach(cleanup)

const products = [
  { name: 'Hamburguesa de Pollo', stock: 40, price: 24 },
  { name: 'Hamburguesa Vegetariana', stock: 30, price: 22 },
  { name: 'Patatas Fritas', stock: 50, price: 6 },
  { name: 'Helado', stock: 30, price: 4 },
]

async function openMenu() {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: 'Pedir Comida' }))
  await screen.findByRole('heading', { name: 'Carta' })
  return user
}

describe('Comida rápida online', () => {
  it('muestra los cuatro productos con sus existencias iniciales', () => {
    render(<App />)
    const rows = screen.getAllByRole('listitem')
    expect(rows).toHaveLength(4)

    for (const { name, stock } of products) {
      const row = rows.find(item => within(item).queryByRole('heading', { name }))
      assert(row, `Falta el producto ${name}`)
      expect(within(row).queryByText(`#${stock}`)).not.toBeNull()
    }
  })

  it('muestra los cuatro productos y sus precios al pulsar Pedir Comida', async () => {
    await openMenu()
    const rows = screen.getAllByRole('listitem')
    expect(rows).toHaveLength(4)

    for (const { name, price } of products) {
      const row = rows.find(item => within(item).queryByRole('button', { name }))
      assert(row, `Falta el producto ${name}`)
      expect(within(row).queryByText(`${price}€`)).not.toBeNull()
    }
  })

  it('actualiza el total de 24 € a 120 € al pedir cinco hamburguesas de pollo', async () => {
    const user = await openMenu()
    await user.click(screen.getByRole('button', { name: 'Hamburguesa de Pollo' }))
    expect(screen.getByText('Total: 24€')).toBeTruthy()

    const quantity = screen.getByRole('spinbutton', { name: 'Cantidad' })
    await user.clear(quantity)
    await user.type(quantity, '5')
    expect(screen.getByText('Total: 120€')).toBeTruthy()
  })
})
