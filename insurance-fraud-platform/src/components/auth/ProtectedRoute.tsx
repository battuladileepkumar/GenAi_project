import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

interface ProtectedRouteProps {
  children?: React.ReactNode
  requiredRole?: 'user' | 'investigator' | 'admin'
}

const roleHierarchy = { user: 0, investigator: 1, admin: 2 }

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (requiredRole && roleHierarchy[user.role] < roleHierarchy[requiredRole]) {
    return <Navigate to="/dashboard" replace />
  }

  return children ? <>{children}</> : <Outlet />
}
