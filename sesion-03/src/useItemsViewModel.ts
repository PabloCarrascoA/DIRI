import { useState } from 'react';
import { productos } from './itemsModel';

export function useItemsViewModel(id?: string) {
  const [idSeleccionado, seleccionarProducto] = useState<string>();
  const todos = Object.values(productos);
  const items = id === undefined ? todos : todos.filter(producto => producto.id === id);
  const productoSeleccionado = items.find(producto => producto.id === idSeleccionado);

  function buscarProducto(consulta: string) {
    const termino = consulta.trim().toLocaleLowerCase('es');
    if (!termino) return false;

    const encontrado = items.find(producto => producto.id === termino)
      ?? items.find(producto => producto.nombre.toLocaleLowerCase('es').includes(termino));

    if (!encontrado) return false;

    seleccionarProducto(encontrado.id);
    return true;
  }

  return { items, productoSeleccionado, seleccionarProducto, buscarProducto };
}
