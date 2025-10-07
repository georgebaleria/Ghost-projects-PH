import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { User, LogOut, Settings, Shield } from 'lucide-react'

const UserMenu = () => {
  const { currentUser, userData, logout } = useAuth()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    setIsOpen(false)
  }

  if (!currentUser) return null

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 text-gray-700 hover:text-ghost-red transition-colors"
      >
        <div className="w-8 h-8 bg-ghost-red rounded-full flex items-center justify-center">
          <User className="h-4 w-4 text-white" />
        </div>
        <span className="hidden md:block font-medium">{userData?.name || 'User'}</span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20 border border-gray-200">
            <div className="px-4 py-2 border-b border-gray-100">
              <p className="text-sm font-medium text-gray-900">{userData?.name}</p>
              <p className="text-xs text-gray-500">{currentUser.email}</p>
              {userData?.role && (
                <div className="flex items-center mt-1">
                  <Shield className="h-3 w-3 text-ghost-red mr-1" />
                  <span className="text-xs text-ghost-red font-medium capitalize">
                    {userData.role}
                  </span>
                </div>
              )}
            </div>
            
            <div className="py-1">
              <button
                onClick={() => setIsOpen(false)}
                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <Settings className="h-4 w-4 mr-3" />
                Settings
              </button>
              
              <button
                onClick={handleLogout}
                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <LogOut className="h-4 w-4 mr-3" />
                Sign Out
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default UserMenu
