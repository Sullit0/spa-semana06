import { useEffect, useState, useCallback } from 'react'
import axios from 'axios'

// Hook genérico para cualquier petición. Encapsula el patrón
// loading/data/error + AbortController + reintentos.
//
// Diseño:
// - `asyncFn` recibe el AbortSignal como argumento, no como dependencia.
// - `deps` es el array que dispara el re-fetch (igual semántica que useEffect).
// - `reload()` re-ejecuta manualmente (útil para botón "Reintentar").
//
// Por qué async/await con try/catch (regla de la guía):
// - Flujo lineal y manejo de errores explícito.
// - Distingue cancelaciones (axios.isCancel) de errores reales.
export function useAsync(asyncFn, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  const reload = useCallback(() => setReloadKey((k) => k + 1), [])

  useEffect(() => {
    const controller = new AbortController()

    async function run() {
      try {
        setLoading(true)
        setError(null)
        const result = await asyncFn(controller.signal)
        setData(result)
      } catch (err) {
        if (axios.isCancel(err) || err.name === 'CanceledError') return
        setError(err.response?.data?.message || err.message || 'Error desconocido')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    run()
    return () => controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadKey])

  return { data, loading, error, reload }
}
