import { useCallback } from 'react'
import { productService } from '../services/api'
import { useAsync } from './useAsync'

// Hook específico construido sobre useAsync. Mantiene la lista como un
// array (no null) para simplificar el render del lado del consumidor.
export function useProducts({ limit = 12, category } = {}) {
  const fetcher = useCallback(
    (signal) => productService.list({ signal, limit, category }),
    [limit, category],
  )
  const { data, loading, error, reload } = useAsync(fetcher, [limit, category])
  return { data: data ?? [], loading, error, reload }
}
