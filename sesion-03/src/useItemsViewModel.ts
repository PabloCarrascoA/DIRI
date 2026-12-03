import { useState } from 'react';
import { productos } from './itemsModel';

export function useItemsViewModel(id?: string) {
  const [idSeleccionado, seleccionarProducto] = useState<string>();
  const todos = Object.values(productos);
  const items = id === undefined ? todos : todos.filter(producto => producto.id === id);
  const productoSeleccionado = items.find(producto => producto.id === idSeleccionado);

  return { items, productoSeleccionado, seleccionarProducto };
}
