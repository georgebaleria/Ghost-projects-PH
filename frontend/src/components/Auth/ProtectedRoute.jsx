import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { Loader, Shield, AlertTriangle } from 'lucide-react'

const ProtectedRoute = ({ children, requireAuth = true, requireRole = null }) => {
  const { currentUser, userData, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader className="h-8 w-8 animate-spin text-ghost-red mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  // If authentication is required but user is not logged in
  if (requireAuth && !currentUser) {
    return <Navigate to="/signin" replace />
  }

  // If user is logged in but trying to access sign-in page
  if (!requireAuth && currentUser) {
    // Redirect based on role
    if (userData?.role === 'admin') {
      return <Navigate to="/admin" replace />
    } else {
      return <Navigate to="/map" replace />
    }
  }

  // If specific role is required
  if (requireRole && userData?.role !== requireRole) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-red-100 p-3 rounded-full">
              <Shield className="h-8 w-8 text-red-600" />
            </div>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600 mb-4">
            You don't have permission to access this page. This area is restricted to {requireRole}s only.
          </p>
          <div className="flex space-x-3 justify-center">
            <button
              onClick={() => window.history.back()}
              className="btn-secondary"
            >
              Go Back
            </button>
            <button
              onClick={() => window.location.href = '/'}
              className="btn-primary"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    )
  }

  return children
}

export default ProtectedRoute
