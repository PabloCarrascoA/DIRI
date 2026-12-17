import { lazy, Suspense, useState } from 'react'
import type { MenuItem } from './entities/entities'

const Foods = lazy(() => import('./components/Foods'))

const initialMenuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Hamburguesa de Pollo',
    quantity: 40,
    desc: 'Pollo frito con lechuga, tomate, queso y mayonesa.',
    price: 24,
    image: 'cb.svg',
  },
  {
    id: 2,
    name: 'Hamburguesa Vegetariana',
    quantity: 30,
    desc: 'Hamburguesa vegetal con lechuga, tomate, queso vegano y mayonesa.',
    price: 22,
    image: 'vb.svg',
  },
  {
    id: 3,
    name: 'Patatas Fritas',
    quantity: 50,
    desc: 'Patatas crujientes con sal y romero.',
    price: 6,
    image: 'chips.svg',
  },
  {
    id: 4,
    name: 'Helado',
    quantity: 30,
    desc: 'Helado de fresa y vainilla en cucurucho.',
    price: 4,
    image: 'ic.svg',
  },
]

function App() {
  const [menuItems, setMenuItems] = useState(initialMenuItems)
  const [isChooseFoodPage, setIsChooseFoodPage] = useState(false)

  function updateStock(id: number, quantity: number) {
    setMenuItems(items => items.map(item =>
      item.id === id && quantity > 0 && quantity <= item.quantity
        ? { ...item, quantity: item.quantity - quantity }
        : item
    ))
  }

  return (
    <main>
      <header>
        <h1>Comida Rápida Online</h1>
        <button onClick={() => setIsChooseFoodPage(!isChooseFoodPage)}>
          {isChooseFoodPage ? 'Disponibilidad' : 'Pedir Comida'}
        </button>
      </header>

      {isChooseFoodPage ? (
        <Suspense fallback={<p role="status">Cargando la carta…</p>}>
          <Foods foodItems={menuItems} onQuantityUpdated={updateStock} />
        </Suspense>
      ) : (
        <>
          <h2>Menús</h2>
          <ul>
            {menuItems.map(item => (
              <li key={item.id} className="stock">
                <h3>{item.name}</h3>
                <span>#{item.quantity}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  )
}

export default App
