import type { MenuItem } from '../entities/entities'

interface FoodsProps {
  foodItems: MenuItem[]
}

function Foods({ foodItems }: FoodsProps) {
  return (
    <>
      <h2>Carta</h2>
      <ul>
        {foodItems.map(item => (
          <li key={item.id}>
            <img src={`/images/${item.image}`} alt={item.name} />
            <div className="foodItem">
              <h3>{item.name}</h3>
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
