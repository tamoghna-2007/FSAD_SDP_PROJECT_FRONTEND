import axios from 'axios'
import { API_BASE_URL } from '../config/env'
import { getStoredAuth } from './authStorage'
import { getErrorMessage } from './error'

export const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
})

http.interceptors.request.use((config) => {
  const auth = getStoredAuth()
  const token = auth?.token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

http.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(new Error(getErrorMessage(error))),
)
