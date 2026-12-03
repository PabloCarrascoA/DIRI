import { productos } from './itemsModel';

export function useItemsViewModel() {
  return { items: Object.values(productos) };
}
