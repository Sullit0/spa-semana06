import { useState } from 'react'
import styles from './ProductForm.module.css'

const initialValues = {
  title: '',
  brand: '',
  price: '',
  category: 'smartphones',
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
  const [submitted, setSubmitted] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    // Limpiar el error del campo modificado mejora la UX sin re-validar todo.
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const v = validate(values)
    if (Object.keys(v).length > 0) {
      setErrors(v)
      setSubmitted(null)
      return
    }
    setErrors({})
    setSubmitted({
      ...values,
      price: Number(values.price),
      submittedAt: new Date().toISOString(),
    })
  }

  const handleReset = () => {
    setValues(initialValues)
    setErrors({})
    setSubmitted(null)
  }

  return (
    <section className={styles.wrap}>
      <h2>Registrar Producto</h2>
      <p style={{ color: 'var(--muted)' }}>
        Formulario controlado con validación local. Al enviar, los datos se
        muestran abajo (sin POST al backend, para no contaminar la API pública).
      </p>

      {/* Banner condicional con && — solo se monta si hay envío válido */}
      {submitted && (
        <div className={styles.banner}>
          ✓ Producto registrado correctamente.
        </div>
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
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className={styles.actions}>
          <button type="button" onClick={handleReset}>Limpiar</button>
          <button type="submit" className={styles.submit}>Registrar</button>
        </div>
      </form>

      {/* Render condicional ternario alterno: aquí preferimos && porque
          el "else" no aporta valor visual */}
      {submitted && (
        <div className={styles.preview}>
          <h3>Datos enviados</h3>
          <pre>{JSON.stringify(submitted, null, 2)}</pre>
        </div>
      )}
    </section>
  )
}
