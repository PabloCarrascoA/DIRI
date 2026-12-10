import { useRef, type SubmitEvent } from 'react';
import { useParams } from 'react-router';
import { useItemsViewModel } from './useItemsViewModel';

const formatoPrecio = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
});

export default function ItemsView() {
  const { id } = useParams();
  const { items, productoSeleccionado, seleccionarProducto, buscarProducto } = useItemsViewModel(id);
  const dialogo = useRef<HTMLDialogElement>(null);

  function enviarBusqueda(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    const consulta = new FormData(evento.currentTarget).get('consulta');

    if (typeof consulta === 'string' && !buscarProducto(consulta)) {
      dialogo.current?.showModal();
    }
  }

  return (
    <main>
      <h1>Productos</h1>
      <form onSubmit={enviarBusqueda} role="search">
        <label htmlFor="consulta-producto">ID o nombre</label>{' '}
        <input id="consulta-producto" name="consulta" type="search" required />{' '}
        <button type="submit">Buscar</button>
      </form>
      <table>
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Nombre</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>
                <button
                  type="button"
                  aria-pressed={productoSeleccionado?.id === item.id}
                  onClick={() => seleccionarProducto(item.id)}
                >
                  {item.nombre}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {items.length === 0 && <p> No se encontró ningún producto con ese ID.</p>}
      {productoSeleccionado && (
        <section className="producto-seleccionado" aria-labelledby="titulo-producto">
          <h2 id="titulo-producto">Producto seleccionado</h2>
          <p>ID: {productoSeleccionado.id}</p>
          <p>Nombre: {productoSeleccionado.nombre}</p>
          <p>Precio: {formatoPrecio.format(productoSeleccionado.precio)}</p>
        </section>
      )}
      <dialog ref={dialogo} aria-labelledby="titulo-sin-resultados">
        <h2 id="titulo-sin-resultados">Producto no encontrado</h2>
        <p>No se encontró ningún producto con esa búsqueda.</p>
        <form method="dialog">
          <button type="submit">Cerrar</button>
        </form>
      </dialog>
    </main>
  );
}
