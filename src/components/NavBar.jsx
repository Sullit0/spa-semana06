import { NavLink } from 'react-router-dom'

// Paso 2: NavLink aplica la clase 'active' automáticamente cuando la URL coincide,
// dando feedback visual sin recargar la página (client-side routing).
export default function NavBar() {
  const linkClass = ({ isActive }) => (isActive ? 'active' : undefined)

  return (
    <header className="navbar">
      <span className="brand">SPA · Semana 06</span>
      <nav>
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/productos" className={linkClass}>Productos</NavLink>
        <NavLink to="/formulario" className={linkClass}>Formulario</NavLink>
      </nav>
    </header>
  )
}
