import { useCallback, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { productService } from '../services/api'
import { useAsync } from '../hooks/useAsync'
import Alert from '../components/Alert'
import styles from './ProductList.module.css'

// Componente presentacional: recibe datos por props y no conoce el origen.
// Esto demuestra transmisión de datos mediante props (objetivo de la práctica).
function ProductCard({ product }) {
  const lowStock = product.stock < 20
  return (
    <Link to={`/productos/${product.id}`} className={styles.card}>
      <div className={styles.thumb}>
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </div>
      <div className={styles.body}>
        <span className={styles.brand}>{product.brand || product.category}</span>
        <h3 className={styles.title}>{product.title}</h3>
        <div className={styles.row}>
          <span className={styles.price}>${product.price.toFixed(2)}</span>
          {/* Renderizado condicional con && */}
          {product.rating && (
            <span className={styles.rating}>★ {product.rating.toFixed(1)}</span>
          )}
        </div>
        {/* Renderizado condicional con ternario */}
        <span className={lowStock ? `${styles.stock} ${styles.stockLow}` : styles.stock}>
          {lowStock ? `Stock bajo: ${product.stock}` : `En stock: ${product.stock}`}
        </span>
      </div>
    </Link>
  )
}

function SkeletonGrid() {
  return (
    <div className={styles.skeletonGrid}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={`sk-${i}`} className={styles.skeletonCard} />
      ))}
    </div>
  )
}

export default function ProductList() {
  // useSearchParams hace que el filtro viva en la URL (estado compartible).
  // ?categoria=smartphones → state derivado, sin duplicar en useState.
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('categoria') || ''
  const [query, setQuery] = useState('')

  const { data, loading, error, reload } = useProducts({
    limit: 30,
    category: category || undefined,
  })

  // Hook para cargar la lista de categorías (independiente del listado).
  // Demuestra que se pueden tener múltiples efectos paralelos.
  const fetchCategories = useCallback(
    (signal) => productService.categories({ signal }),
    [],
  )
  const { data: categories } = useAsync(fetchCategories, [])

  // useMemo evita re-filtrar en cada render si data/query no cambian.
  // Paso 5: mecanismo que evita renderizado innecesario tras el fetch.
  const filtered = useMemo(() => {
    if (!query.trim()) return data
    const q = query.toLowerCase()
    return data.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.brand && p.brand.toLowerCase().includes(q)),
    )
  }, [data, query])

  const handleCategoryChange = (e) => {
    const value = e.target.value
    // setSearchParams sincroniza la URL — al cambiar, el hook re-fetchea.
    if (value) setSearchParams({ categoria: value })
    else setSearchParams({})
  }

  return (
    <section>
      <div className={styles.header}>
        <h2>Productos {!loading && `(${filtered.length})`}</h2>
        <div className={styles.controls}>
          <select
            value={category}
            onChange={handleCategoryChange}
            disabled={loading}
          >
            <option value="">Todas las categorías</option>
            {categories?.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <input
            className={styles.search}
            type="search"
            placeholder="Buscar por título o marca…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={loading || !!error}
          />
        </div>
      </div>

      {/* Manejo explícito de los tres estados: loading, error, data */}
      {loading && <SkeletonGrid />}
      {error && (
        <Alert tone="error" action={<button onClick={reload}>Reintentar</button>}>
          Error al cargar productos: {error}
        </Alert>
      )}
      {!loading && !error && filtered.length === 0 && (
        <div className={styles.empty}>No se encontraron productos.</div>
      )}
      {!loading && !error && filtered.length > 0 && (
        <div className={styles.grid}>
          {/* Renderizado iterativo con key estable basada en id (NO en index) */}
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}
