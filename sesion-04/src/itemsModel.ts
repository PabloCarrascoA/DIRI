export type Producto = {
  id: string;
  nombre: string;
  precio: number;
};

export const productos: Record<string, Producto> = {
  '1': { id: '1', nombre: 'Cuaderno', precio: 3.5 },
  '2': { id: '2', nombre: 'Bolígrafo', precio: 1.2 },
  '3': { id: '3', nombre: 'Carpeta', precio: 4.75 },
};
