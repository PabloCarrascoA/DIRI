import { Link } from 'react-router';

export default function RutaNoEncontradaView() {
  return (
    <main>
      <h1>Ruta no encontrada</h1>
      <p>La página que buscas no existe.</p>
      <Link to="/items">Volver a Productos</Link>
    </main>
  );
}
