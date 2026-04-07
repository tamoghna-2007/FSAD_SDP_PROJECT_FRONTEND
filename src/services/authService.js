import { http } from './http'

export const authService = {
  register: async (payload) => {
    const { data } = await http.post('/auth/register', payload)
    return data
  },
  login: async (payload) => {
    const { data } = await http.post('/auth/login', payload)
    return data
  },
  forgotPassword: async (payload) => {
    const { data } = await http.post('/auth/forgot-password', payload)
    return data
  },
  resetPassword: async (payload) => {
    const { data } = await http.post('/auth/reset-password', payload)
    return data
  },
}
