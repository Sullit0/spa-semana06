import axios from 'axios'

// Instancia centralizada de axios con baseURL y timeout. Esto permite que cada
// servicio sea declarativo y que cambios de host se hagan en un solo lugar.
export const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

// Servicio dedicado a productos. Cada función acepta un AbortSignal para que
// el componente que la invoca pueda cancelar la petición durante cleanup,
// evitando setState sobre un componente desmontado o respuestas obsoletas.
export const productService = {
  async list({ signal, limit = 12, category } = {}) {
    const path = category ? `/products/category/${category}` : '/products'
    const { data } = await api.get(path, { signal, params: { limit } })
    return data.products
  },
  async byId(id, { signal } = {}) {
    const { data } = await api.get(`/products/${id}`, { signal })
    return data
  },
  async categories({ signal } = {}) {
    const { data } = await api.get('/products/category-list', { signal })
    return data
  },
  // POST: dummyjson simula la creación y devuelve el producto con un id nuevo.
  // No persiste — es endpoint público — pero el round-trip es real.
  async create(payload, { signal } = {}) {
    const { data } = await api.post('/products/add', payload, { signal })
    return data
  },
}
