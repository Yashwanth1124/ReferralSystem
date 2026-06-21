import { Navigate } from 'react-router-dom'
import { getToken } from '../api/client.js'

/**
 * Renders its children only when the jwt_token cookie exists.
 * Otherwise redirects to /login.
 */
function ProtectedRoute({ children }) {
  const token = getToken()
  if (!token) {
    return <Navigate to="/login" replace />
  }
  return children
}

export default ProtectedRoute
