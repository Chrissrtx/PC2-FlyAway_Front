import { isAxiosError } from 'axios'

export function getErrorMessage(error: unknown, fallback = 'Ocurrió un error inesperado'): string {
  if (isAxiosError(error)) {
    const detail = error.response?.data?.detail
    if (typeof detail === 'string' && detail.trim()) {
      return detail
    }
    if (error.response?.status === 401) {
      return 'Credenciales incorrectas'
    }
  }

  if (error instanceof Error && error.message) {
    return error.message
  }

  return fallback
}
