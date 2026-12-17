import { lazy, Suspense, useState } from 'react'
import Cart from './components/Cart'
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
  const [cart, setCart] = useState<Record<number, number>>({})
  const [isChooseFoodPage, setIsChooseFoodPage] = useState(false)

  // Las unidades del carrito se reservan del stock inicial.
  const menuItems = initialMenuItems.map(item => ({
    ...item,
    quantity: item.quantity - (cart[item.id] ?? 0),
  }))
  const cartItems = initialMenuItems
    .filter(item => cart[item.id] > 0)
    .map(item => ({ ...item, quantity: cart[item.id] }))

  function addToCart(id: number, quantity: number) {
    const food = initialMenuItems.find(item => item.id === id)
    if (!food || !Number.isInteger(quantity) || quantity < 1) return

    setCart(current => {
      const units = (current[id] ?? 0) + quantity
      return units <= food.quantity ? { ...current, [id]: units } : current
    })
  }

  function removeFromCart(id: number) {
    setCart(current => ({ ...current, [id]: 0 }))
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
          <Foods foodItems={menuItems} onQuantityUpdated={addToCart} />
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
      <Cart items={cartItems} onRemove={removeFromCart} />
    </main>
  )
}

export default App
