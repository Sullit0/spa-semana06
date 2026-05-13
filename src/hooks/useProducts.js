import { useEffect, useState } from 'react'
import axios from 'axios'
import { productService } from '../services/api'

// Paso 3: hook personalizado que encapsula loading/data/error y cancelación.
//
// Por qué AbortController:
//   - En desarrollo, StrictMode monta el componente dos veces a propósito para
//     forzar a detectar efectos no idempotentes. Sin cleanup, eso dispara dos
//     peticiones y el segundo setState puede llegar después del primero,
//     dejando estado inconsistente.
//   - Si el usuario navega a otra ruta antes de que la promesa resuelva,
//     el cleanup aborta y evitamos setState en un componente desmontado.
//
// Por qué async/await y no .then().catch() anidados:
//   - Lectura lineal, manejo de errores explícito con try/catch (regla de la guía).
//   - Permite diferenciar entre cancelación intencional y error real.
export function useProducts(limit = 12) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchProducts() {
      try {
        setLoading(true)
        setError(null)
        const products = await productService.list({
          signal: controller.signal,
          limit,
        })
        setData(products)
      } catch (err) {
        // axios.isCancel detecta correctamente cancelaciones por AbortController.
        // Si fue cancelación intencional, NO debemos actualizar el estado de
        // error porque el componente probablemente está siendo desmontado.
        if (axios.isCancel(err) || err.name === 'CanceledError') return
        setError(err.message || 'Error desconocido al cargar productos')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    fetchProducts()

    return () => controller.abort()
  }, [limit])

  return { data, loading, error }
}
