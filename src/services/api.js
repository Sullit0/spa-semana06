import axios from 'axios'

// Instancia centralizada de axios con baseURL y timeout. Esto permite que cada
// servicio sea declarativo y que cambios de host se hagan en un solo lugar.
export const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
})

// Servicio dedicado a productos. Cada función acepta un AbortSignal para que
// el componente que la invoca pueda cancelar la petición durante cleanup,
// evitando setState sobre un componente desmontado o respuestas obsoletas.
export const productService = {
  async list({ signal, limit = 12 } = {}) {
    const { data } = await api.get('/products', { signal, params: { limit } })
    return data.products
  },
  async byId(id, { signal } = {}) {
    const { data } = await api.get(`/products/${id}`, { signal })
    return data
  },
}
