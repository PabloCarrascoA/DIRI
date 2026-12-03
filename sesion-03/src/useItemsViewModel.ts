import { productos } from './itemsModel';

export function useItemsViewModel(id?: string) {
  const todos = Object.values(productos);
  const items = id === undefined ? todos : todos.filter(producto => producto.id === id);

  return { items };
}
