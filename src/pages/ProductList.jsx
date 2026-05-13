import { useMemo, useState } from 'react'
import { useProducts } from '../hooks/useProducts'
import styles from './ProductList.module.css'

// Componente presentacional: recibe datos por props y no conoce el origen.
// Esto demuestra transmisión de datos mediante props (objetivo de la práctica).
function ProductCard({ product }) {
  const lowStock = product.stock < 20
  return (
    <article className={styles.card}>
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
    </article>
  )
}

function SkeletonGrid() {
  // Usar el índice como key aquí es seguro porque la lista es estática y
  // no muta — la guía advierte contra usar index cuando la lista cambia.
  return (
    <div className={styles.skeletonGrid}>
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={`sk-${i}`} className={styles.skeletonCard} />
      ))}
    </div>
  )
}

export default function ProductList() {
  const { data, loading, error } = useProducts(12)
  const [query, setQuery] = useState('')

  // useMemo evita re-filtrar en cada render si data/query no cambian.
  // Paso 5: este es uno de los mecanismos que evita renderizado innecesario
  // tras el fetch — el resultado se memoriza por dependencias.
  const filtered = useMemo(() => {
    if (!query.trim()) return data
    const q = query.toLowerCase()
    return data.filter((p) =>
      p.title.toLowerCase().includes(q) ||
      (p.brand && p.brand.toLowerCase().includes(q))
    )
  }, [data, query])

  return (
    <section>
      <div className={styles.header}>
        <h2>Productos ({filtered.length})</h2>
        <input
          className={styles.search}
          type="search"
          placeholder="Buscar por título o marca…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={loading || !!error}
        />
      </div>

      {/* Manejo explícito de los tres estados: loading, error, data */}
      {loading && <SkeletonGrid />}
      {error && (
        <div className={styles.error}>
          Error al cargar productos: {error}
        </div>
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
