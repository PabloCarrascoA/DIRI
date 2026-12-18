import { use, useState } from 'react'
import { FoodItemsContext } from '../context/FoodContext'
import FoodOrder from './FoodOrder'

function Foods() {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const context = use(FoodItemsContext)
  if (!context) throw new Error('Foods necesita estar dentro de FoodItemsContext')

  const { menuItems } = context
  const selectedFood = menuItems.find(item => item.id === selectedId)

  if (selectedFood) {
    return (
      <FoodOrder
        food={selectedFood}
        onReturnToMenu={() => setSelectedId(null)}
      />
    )
  }

  return (
    <>
      <h2>Carta</h2>
      <ul>
        {menuItems.map(item => (
          <li key={item.id}>
            <img src={`${import.meta.env.BASE_URL}images/${item.image}`} alt={item.name} />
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
