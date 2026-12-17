import type { MenuItem } from '../entities/entities'

interface CartProps {
  items: MenuItem[]
  onRemove(id: number): void
}

function Cart({ items, onRemove }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <section className="cart" aria-labelledby="cart-title">
      <h2 id="cart-title">Carrito</h2>
      {items.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <ul>
          {items.map(item => (
            <li key={item.id}>
              <div>
                <h3>{item.name}</h3>
                <span>{item.quantity} × {item.price} €</span>
              </div>
              <strong>{item.quantity * item.price} €</strong>
              <button aria-label={`Quitar ${item.name}`} onClick={() => onRemove(item.id)}>
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="cartTotal" aria-live="polite">Total del carrito: {total} €</p>
    </section>
  )
}

export default Cart
