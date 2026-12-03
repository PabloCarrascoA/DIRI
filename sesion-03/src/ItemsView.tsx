import { useParams } from 'react-router';
import { useItemsViewModel } from './useItemsViewModel';

export default function ItemsView() {
  const { id } = useParams();
  const { items } = useItemsViewModel(id);

  return (
    <main>
      <h1>Productos</h1>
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
              <td>{item.nombre}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {items.length === 0 && <p>No se encontró ningún producto con ese ID.</p>}
    </main>
  );
}
