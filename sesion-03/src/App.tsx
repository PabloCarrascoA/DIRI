import { BrowserRouter, Navigate, NavLink, Route, Routes, useMatch, useNavigate } from 'react-router';
import AyudaView from './AyudaView';
import ItemsView from './ItemsView';
import RutaNoEncontradaView from './RutaNoEncontradaView';
import './App.css';

function Menu() {
  const navigate = useNavigate();
  const ayudaActiva = useMatch('/ayuda/*');

  return (
    <nav className="menu-principal" aria-label="Menú principal">
      <NavLink to="/items">Productos</NavLink>
      <button
        type="button"
        aria-current={ayudaActiva ? 'page' : undefined}
        onClick={() => navigate('/ayuda')}
      >
        Ayuda
      </button>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Menu />
      <Routes>
        <Route index element={<Navigate to="/items" replace />} />
        <Route path="items/:id?" element={<ItemsView />} />
        <Route path="ayuda" element={<AyudaView />}>
          <Route
            path="preguntas-frecuentes"
            element={
              <section>
                <h2>Preguntas más frecuentes</h2>
                <h3>¿Dónde puedo ver todos los productos?</h3>
                <p>Pulsa Productos en el menú para abrir el listado completo.</p>
              </section>
            }
          />
          <Route
            path="referencia"
            element={
              <section>
                <h2>Referencia</h2>
                <p>Cada producto tiene un ID, un nombre y un precio.</p>
                <p>Usa una dirección como <code>/items/2</code> para ver un producto por su ID.</p>
              </section>
            }
          />
        </Route>
        <Route path="*" element={<RutaNoEncontradaView />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
