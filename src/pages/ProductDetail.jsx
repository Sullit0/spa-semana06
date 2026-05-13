import { useCallback, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { productService } from '../services/api'
import { useAsync } from '../hooks/useAsync'
import Spinner from '../components/Spinner'
import Alert from '../components/Alert'
import styles from './ProductDetail.module.css'

// Ruta dinámica /productos/:id. useParams nos da el id desde la URL.
// useNavigate permite navegar programáticamente (botón "volver").
export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeImg, setActiveImg] = useState(0)

  // useCallback estabiliza la referencia para que useAsync no re-fetch
  // en cada render. Las deps de useAsync siguen siendo [id].
  const fetcher = useCallback(
    (signal) => productService.byId(id, { signal }),
    [id],
  )
  const { data: product, loading, error, reload } = useAsync(fetcher, [id])

  if (loading) return <Spinner label={`Cargando producto #${id}…`} />

  if (error) {
    return (
      <Alert tone="error" action={<button onClick={reload}>Reintentar</button>}>
        No se pudo cargar el producto: {error}
      </Alert>
    )
  }

  if (!product) return null

  // Ternario alternativo y operadores opcionales — render condicional rico
  const images = product.images?.length ? product.images : [product.thumbnail]
  const hasDiscount = product.discountPercentage > 0
  const finalPrice = hasDiscount
    ? (product.price * (1 - product.discountPercentage / 100)).toFixed(2)
    : product.price.toFixed(2)

  return (
    <section>
      <div className={styles.back}>
        <button onClick={() => navigate(-1)}>← Volver</button>
      </div>

      <article className={styles.layout}>
        <div className={styles.gallery}>
          <img className={styles.mainImg} src={images[activeImg]} alt={product.title} />
          {/* Renderizado iterativo en miniatura, key estable por url */}
          {images.length > 1 && (
            <div className={styles.thumbs}>
              {images.map((src, i) => (
                <img
                  key={src}
                  className={`${styles.thumb} ${i === activeImg ? styles.active : ''}`}
                  src={src}
                  alt={`${product.title} vista ${i + 1}`}
                  onClick={() => setActiveImg(i)}
                />
              ))}
            </div>
          )}
        </div>

        <div className={styles.info}>
          <span className={styles.brand}>{product.brand || product.category}</span>
          <h2 className={styles.title}>{product.title}</h2>
          <p className={styles.desc}>{product.description}</p>

          <div className={styles.priceBlock}>
            <span className={styles.price}>${finalPrice}</span>
            {hasDiscount && (
              <span className={styles.discount}>
                −{product.discountPercentage.toFixed(0)}%
              </span>
            )}
          </div>

          <dl className={styles.metaGrid}>
            <div className={styles.meta}>
              <dt>Categoría</dt>
              <dd>
                <Link to={`/productos?categoria=${product.category}`}>
                  {product.category}
                </Link>
              </dd>
            </div>
            <div className={styles.meta}>
              <dt>Rating</dt>
              <dd>★ {product.rating?.toFixed(1) ?? '—'}</dd>
            </div>
            <div className={styles.meta}>
              <dt>Stock</dt>
              <dd className={product.stock < 20 ? styles.stockLow : styles.stockOk}>
                {product.stock} unidades
              </dd>
            </div>
            <div className={styles.meta}>
              <dt>SKU</dt>
              <dd>{product.sku || `#${product.id}`}</dd>
            </div>
          </dl>
        </div>
      </article>
    </section>
  )
}
