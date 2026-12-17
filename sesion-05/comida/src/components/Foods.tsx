import { useState } from 'react'
import type { MenuItem } from '../entities/entities'
import FoodOrder from './FoodOrder'

interface FoodsProps {
  foodItems: MenuItem[]
  onQuantityUpdated(id: number, quantity: number): void
}

function Foods({ foodItems, onQuantityUpdated }: FoodsProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const selectedFood = foodItems.find(item => item.id === selectedId)
  const [confirmation, setConfirmation] = useState('')

  function confirmOrder(id: number, quantity: number) {
    const food = foodItems.find(item => item.id === id)
    if (!food || quantity < 1 || quantity > food.quantity) return
    onQuantityUpdated(id, quantity)
    setConfirmation(`Pedido enviado: ${quantity} × ${food.name}.`)
  }

  if (selectedFood) {
    return (
      <>
        <FoodOrder
          food={selectedFood}
          onQuantityUpdated={confirmOrder}
          onReturnToMenu={() => {
            setSelectedId(null)
            setConfirmation('')
          }}
        />
        <p className="confirmation" role="status">{confirmation}</p>
      </>
    )
  }

  return (
    <>
      <h2>Carta</h2>
      <ul>
        {foodItems.map(item => (
          <li key={item.id}>
            <img src={`/images/${item.image}`} alt={item.name} />
            <div className="foodItem">
              <h3>
                <button
                  className="chooseFood"
                  disabled={item.quantity === 0}
                  onClick={() => setSelectedId(item.id)}
                >
                  {item.name}{item.quantity === 0 && ' (Agotado)'}
                </button>
              </h3>
              <strong>{item.price}€</strong>
              <p>{item.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

export default Foods
