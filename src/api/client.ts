import axios from 'axios'
import { getToken } from '../utils/storage'

const api = axios.create({
  // Rutas relativas: Vite reenvía /auth, /users y /flights al backend en desarrollo.
  baseURL: '',
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api
