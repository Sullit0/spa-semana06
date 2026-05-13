import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { productService } from '../services/api'
import Alert from '../components/Alert'
import styles from './ProductForm.module.css'

const initialValues = {
  title: '',
  brand: '',
  price: '',
  category: 'smartphones',
  description: '',
}

const categories = ['smartphones', 'laptops', 'fragrances', 'skincare', 'groceries']

function validate(values) {
  const errors = {}
  if (!values.title.trim()) errors.title = 'El título es obligatorio'
  else if (values.title.trim().length < 3) errors.title = 'Mínimo 3 caracteres'
  if (!values.brand.trim()) errors.brand = 'La marca es obligatoria'
  if (values.price === '' || isNaN(Number(values.price))) {
    errors.price = 'Ingresa un precio válido'
  } else if (Number(values.price) <= 0) {
    errors.price = 'El precio debe ser mayor a 0'
  }
  return errors
}

export default function ProductForm() {
  // Paso 4: inputs controlados — el estado de React es la única fuente
  // de verdad. Cada keystroke pasa por onChange y dispara un re-render
  // localizado solo en este componente (no afecta a otras rutas).
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [created, setCreated] = useState(null)
  const [apiError, setApiError] = useState(null)

  // Ref para el AbortController vivo, para cancelar si se desmonta el form
  // o si el usuario re-envía antes de que termine la petición anterior.
  const controllerRef = useRef(null)

  // Cleanup al desmontar: aborta cualquier petición pendiente.
  useEffect(() => () => controllerRef.current?.abort(), [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const v = validate(values)
    if (Object.keys(v).length > 0) {
      setErrors(v)
      setCreated(null)
      setApiError(null)
      return
    }

    // Si había una petición en curso, abórtala antes de iniciar otra.
    controllerRef.current?.abort()
    controllerRef.current = new AbortController()

    setErrors({})
    setApiError(null)
    setSubmitting(true)
    setCreated(null)

    try {
      const payload = { ...values, price: Number(values.price) }
      const result = await productService.create(payload, {
        signal: controllerRef.current.signal,
      })
      setCreated(result)
      setValues(initialValues)
    } catch (err) {
      if (axios.isCancel(err) || err.name === 'CanceledError') return
      setApiError(err.response?.data?.message || err.message || 'Error al crear')
    } finally {
      if (!controllerRef.current.signal.aborted) setSubmitting(false)
    }
  }

  const handleReset = () => {
    controllerRef.current?.abort()
    setValues(initialValues)
    setErrors({})
    setCreated(null)
    setApiError(null)
  }

  return (
    <section className={styles.wrap}>
      <h2>Registrar Producto</h2>
      <p style={{ color: 'var(--muted)' }}>
        Formulario controlado con validación local. Al enviar se hace{' '}
        <code>POST</code> a <code>dummyjson/products/add</code>: la API simula
        la creación y devuelve el producto con un <code>id</code> nuevo (no
        persiste — endpoint público de pruebas).
      </p>

      {/* Banner condicional con && — solo se monta si hay envío válido */}
      {created && (
        <Alert tone="success">
          ✓ Producto creado con id <strong>#{created.id}</strong>
        </Alert>
      )}

      {apiError && (
        <Alert tone="error">No se pudo registrar: {apiError}</Alert>
      )}

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="title">Título</label>
          <input
            id="title"
            name="title"
            value={values.title}
            onChange={handleChange}
            className={errors.title ? styles.inputErr : undefined}
            placeholder="Ej: iPhone 15 Pro"
            disabled={submitting}
          />
          {errors.title && <span className={styles.error}>{errors.title}</span>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="brand">Marca</label>
          <input
            id="brand"
            name="brand"
            value={values.brand}
            onChange={handleChange}
            className={errors.brand ? styles.inputErr : undefined}
            placeholder="Ej: Apple"
            disabled={submitting}
          />
          {errors.brand && <span className={styles.error}>{errors.brand}</span>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="price">Precio (USD)</label>
          <input
            id="price"
            name="price"
            type="number"
            step="0.01"
            value={values.price}
            onChange={handleChange}
            className={errors.price ? styles.inputErr : undefined}
            placeholder="Ej: 999.99"
            disabled={submitting}
          />
          {errors.price && <span className={styles.error}>{errors.price}</span>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="category">Categoría</label>
          <select
            id="category"
            name="category"
            value={values.category}
            onChange={handleChange}
            disabled={submitting}
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="description">Descripción (opcional)</label>
          <textarea
            id="description"
            name="description"
            value={values.description}
            onChange={handleChange}
            rows={3}
            disabled={submitting}
            placeholder="Detalles del producto…"
          />
        </div>

        <div className={styles.actions}>
          <button type="button" onClick={handleReset} disabled={submitting}>
            Limpiar
          </button>
          <button type="submit" className={styles.submit} disabled={submitting}>
            {submitting ? 'Enviando…' : 'Registrar'}
          </button>
        </div>
      </form>

      {created && (
        <div className={styles.preview}>
          <h3>Respuesta del servidor</h3>
          <pre>{JSON.stringify(created, null, 2)}</pre>
        </div>
      )}
    </section>
  )
}
