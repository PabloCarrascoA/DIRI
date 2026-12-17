import { useState, type MouseEventHandler } from 'react'
import type { MenuItem } from '../entities/entities'

interface FoodOrderProps {
  food: MenuItem
  onQuantityUpdated(id: number, quantity: number): void
  onReturnToMenu: MouseEventHandler<HTMLButtonElement>
}

function FoodOrder({ food, onQuantityUpdated, onReturnToMenu }: FoodOrderProps) {
  const [quantity, setQuantity] = useState('1')
  const [sent, setSent] = useState(false)
  const units = Number(quantity)
  const valid = Number.isInteger(units) && units >= 1 && units <= food.quantity

  return (
    <form className="order" onSubmit={event => {
      event.preventDefault()
      if (!valid || sent) return
      onQuantityUpdated(food.id, units)
      setSent(true)
    }}>
      <h2>{food.name}</h2>
      <img src={`/images/${food.image}`} alt="" />
      <p>{food.desc}</p>
      <label>
        Cantidad
        <input type="number" min="1" max={food.quantity} required
          value={quantity} disabled={sent}
          onChange={event => setQuantity(event.target.value)} />
      </label>
      <strong aria-live="polite">
        {sent || valid ? `Total: ${food.price * units}€` : `Elige entre 1 y ${food.quantity} unidades enteras.`}
      </strong>
      <div className="orderActions">
        <button type="submit" disabled={!valid || sent}>Enviar Pedido</button>
        <button type="button" onClick={onReturnToMenu}>Volver al menú</button>
      </div>
    </form>
  )
}

export default FoodOrder
