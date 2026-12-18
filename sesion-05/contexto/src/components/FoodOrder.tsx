import { FoodItemsContext } from '../context/FoodContext'
import { use, useState, type MouseEventHandler } from 'react'
import type { MenuItem } from '../entities/entities'

interface FoodOrderProps {
  food: MenuItem
  onReturnToMenu: MouseEventHandler<HTMLButtonElement>
}

function FoodOrder({ food, onReturnToMenu }: FoodOrderProps) {
  const [quantity, setQuantity] = useState('1')
  const [sent, setSent] = useState(false)
  const context = use(FoodItemsContext)
  if (!context) throw new Error('FoodOrder necesita estar dentro de FoodItemsContext')
  const { setMenuItems } = context
  const units = Number(quantity)
  const valid = Number.isInteger(units) && units >= 1 && units <= food.quantity

  return (
    <form className="order" onSubmit={event => {
      event.preventDefault()
      if (!valid || sent) return
      setMenuItems(items => items.map(item =>
        item.id === food.id && item.quantity >= units
          ? { ...item, quantity: item.quantity - units }
          : item
      ))
      setSent(true)
    }}>
      <h2>{food.name}</h2>
      <img src={`${import.meta.env.BASE_URL}images/${food.image}`} alt="" />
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
      {sent && <p className="confirmation" role="status">Pedido enviado: {units} × {food.name}.</p>}
    </form>
  )
}

export default FoodOrder
