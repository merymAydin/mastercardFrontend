import axios from 'axios'
import { clearAuthStorage, getStoredToken } from '../utils/storage'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api'

/**
 * Central Axios instance for Spring Boot API communication.
 * Attaches the stored JWT and redirects to /login on expired sessions.
 */
export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = getStoredToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      const url = error.config?.url ?? ''
      const isAuthEndpoint =
        url.includes('/auth/login') || url.includes('/auth/register')

      if (!isAuthEndpoint) {
        clearAuthStorage()
        if (window.location.pathname !== '/login') {
          window.location.assign('/login')
        }
      }
    }
    return Promise.reject(error)
  },
)

export default api
