import { http } from './http'

export const createCrudService = (resourcePath) => ({
  list: async () => {
    const { data } = await http.get(resourcePath)
    return data
  },
  getById: async (id) => {
    const { data } = await http.get(`${resourcePath}/${id}`)
    return data
  },
  create: async (payload) => {
    const { data } = await http.post(resourcePath, payload)
    return data
  },
  update: async (id, payload) => {
    const { data } = await http.put(`${resourcePath}/${id}`, payload)
    return data
  },
  remove: async (id) => {
    await http.delete(`${resourcePath}/${id}`)
  },
})
