import { FoodItemsContext } from './context/FoodContext'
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
  const [menuItems, setMenuItems] = useState(initialMenuItems)
  const [isChooseFoodPage, setIsChooseFoodPage] = useState(false)

  // Cada unidad que falta del stock inicial está en el carrito.
  const cartItems = initialMenuItems.map(item => {
    const available = menuItems.find(food => food.id === item.id)
    return { ...item, quantity: item.quantity - (available?.quantity ?? item.quantity) }
  }).filter(item => item.quantity > 0)

  function removeFromCart(id: number) {
    const original = initialMenuItems.find(item => item.id === id)
    if (!original) return
    setMenuItems(items => items.map(item => item.id === id ? original : item))
  }

  return (
    <FoodItemsContext value={{ menuItems, setMenuItems }}>
      <main>
        <header>
          <h1>Comida Rápida Online</h1>
          <button onClick={() => setIsChooseFoodPage(!isChooseFoodPage)}>
            {isChooseFoodPage ? 'Disponibilidad' : 'Pedir Comida'}
          </button>
        </header>

        {isChooseFoodPage ? (
          <Suspense fallback={<p role="status">Cargando la carta…</p>}>
            <Foods />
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
    </FoodItemsContext>
  )
}

export default App
