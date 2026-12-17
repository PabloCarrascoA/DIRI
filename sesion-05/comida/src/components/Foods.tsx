import { useState } from 'react'
import type { MenuItem } from '../entities/entities'
import FoodOrder from './FoodOrder'

interface FoodsProps {
  foodItems: MenuItem[]
}

function Foods({ foodItems }: FoodsProps) {
  const [selectedFood, setSelectedFood] = useState<MenuItem | null>(null)
  const [confirmation, setConfirmation] = useState('')

  function confirmOrder(id: number, quantity: number) {
    const food = foodItems.find(item => item.id === id)
    if (food) setConfirmation(`Pedido enviado: ${quantity} × ${food.name}.`)
  }

  if (selectedFood) {
    return (
      <>
        <FoodOrder
          food={selectedFood}
          onQuantityUpdated={confirmOrder}
          onReturnToMenu={() => {
            setSelectedFood(null)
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
                <button className="chooseFood" onClick={() => setSelectedFood(item)}>
                  {item.name}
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
