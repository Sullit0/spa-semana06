import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'
import { useAsync } from '../hooks/useAsync'
import styles from './Home.module.css'

// Composición con children: Card recibe contenido arbitrario para demostrar
// transmisión de datos mediante props y composición declarativa con JSX.
function Card({ title, accent, children }) {
  return (
    <article className={styles.card} style={accent ? { borderColor: accent } : undefined}>
      <h3 style={accent ? { color: accent } : undefined}>{title}</h3>
      {/* children permite que el padre componga el contenido (no solo texto) */}
      <div>{children}</div>
    </article>
  )
}

function Stat({ label, value, loading }) {
  return (
    <div className={styles.stat}>
      <span className={styles.statLabel}>{label}</span>
      <strong className={styles.statValue}>
        {loading ? '—' : value}
      </strong>
    </div>
  )
}

export default function Home() {
  // Demostración de fetch de stats agregadas en la landing.
  // Se hace una sola petición pidiendo limit=0 para obtener solo el total.
  const fetchStats = useCallback(async (signal) => {
    const [products, categories] = await Promise.all([
      api.get('/products', { signal, params: { limit: 0 } }),
      api.get('/products/category-list', { signal }),
    ])
    return {
      totalProducts: products.data.total,
      totalCategories: categories.data.length,
    }
  }, [])
  const { data: stats, loading } = useAsync(fetchStats, [])

  return (
    <section>
      <div className={styles.hero}>
        <h1>SPA con React + Vite</h1>
        <p>
          Aplicación de una sola página para la Guía Práctica Semana 06.
          Implementa routing client-side, consumo de API con axios y
          formularios controlados con validación.
        </p>
        <div className={styles.cta}>
          <Link to="/productos"><button className={styles.primaryBtn}>Ver productos</button></Link>
          <Link to="/formulario"><button>Registrar producto</button></Link>
        </div>
      </div>

      <div className={styles.stats}>
        <Stat label="Productos disponibles" value={stats?.totalProducts} loading={loading} />
        <Stat label="Categorías" value={stats?.totalCategories} loading={loading} />
        <Stat label="API" value="dummyjson.com" loading={false} />
        <Stat label="Render" value="CSR (Vite)" loading={false} />
      </div>

      <div className={styles.grid}>
        <Card title="Routing SPA" accent="#38bdf8">
          BrowserRouter + Routes/Route + NavLink. Rutas dinámicas con{' '}
          <code>useParams</code> y query state con <code>useSearchParams</code>.
        </Card>
        <Card title="Consumo de API" accent="#a78bfa">
          axios + async/await + try/catch dentro de useEffect.
          AbortController en cleanup para evitar peticiones duplicadas en
          StrictMode y race conditions.
        </Card>
        <Card title="Formularios" accent="#4ade80">
          Inputs controlados con useState, validación local y POST real al
          backend. Estado de envío + feedback al usuario.
        </Card>
        <Card title="CSR validado" accent="#fbbf24">
          Render del lado del cliente, navegación sin recargas. useMemo y
          dependencias estables evitan trabajo innecesario tras fetch.
        </Card>
      </div>
    </section>
  )
}
