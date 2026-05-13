import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import ProductList from './pages/ProductList'
import ProductDetail from './pages/ProductDetail'
import ProductForm from './pages/ProductForm'
import NotFound from './pages/NotFound'
import './App.css'

// Paso 2: BrowserRouter envuelve a App en main.jsx. Aquí declaramos las rutas.
// Preferimos BrowserRouter sobre HashRouter porque produce URLs limpias y es
// la opción estándar para SPAs servidas detrás de un servidor que devuelva
// index.html para rutas desconocidas (configuración recomendada).
function App() {
  return (
    <div className="app">
      <NavBar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<ProductList />} />
          <Route path="/productos/:id" element={<ProductDetail />} />
          <Route path="/formulario" element={<ProductForm />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">
        Desarrollo de Aplicaciones Web · Semana 06 · 2026
      </footer>
    </div>
  )
}

export default App
