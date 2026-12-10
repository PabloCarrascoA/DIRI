import { NavLink, Outlet } from 'react-router';

export default function AyudaView() {
  return (
    <main>
      <h1>Ayuda</h1>
      <nav aria-label="Secciones de ayuda">
        <NavLink to="preguntas-frecuentes">Preguntas más frecuentes</NavLink>
        {' · '}
        <NavLink to="referencia">Referencia</NavLink>
      </nav>
      <Outlet />
    </main>
  );
}
