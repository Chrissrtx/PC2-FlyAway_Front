import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getToken } from '../utils/storage'
import LoadingSpinner from './LoadingSpinner'

export default function ProtectedRoute() {
  const { isLoading } = useAuth()
  const location = useLocation()
  const hasToken = Boolean(getToken())

  if (isLoading) {
    return (
      <div className="flex justify-center py-16">
        <LoadingSpinner />
      </div>
    )
  }

  if (!hasToken) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
