import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

// NavLink aplica la clase 'active' automáticamente cuando la URL coincide,
// dando feedback visual sin recargar la página (client-side routing).
// En móvil colapsa el menú con un hamburger toggle.
export default function NavBar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  // Al cambiar de ruta, cerrar el menú móvil automáticamente.
  useEffect(() => setOpen(false), [location.pathname])

  const linkClass = ({ isActive }) => (isActive ? 'active' : undefined)
  const collapsedClass = open ? 'navbar' : 'navbar collapsed'

  return (
    <header className={collapsedClass}>
      <span className="brand">SPA · Semana 06</span>
      <button
        className="hamburger"
        type="button"
        aria-label="Menú"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        ☰
      </button>
      <nav>
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/productos" className={linkClass}>Productos</NavLink>
        <NavLink to="/formulario" className={linkClass}>Formulario</NavLink>
      </nav>
    </header>
  )
}
