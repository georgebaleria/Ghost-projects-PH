import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AlertTriangle, Menu, X } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import UserMenu from './Auth/UserMenu'

const Header = () => {
  const { currentUser, userData } = useAuth()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isActive = (path) => {
    return location.pathname === path
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="container">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3" onClick={closeMobileMenu}>
            <div className="bg-ghost-red p-2 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Ghost Projects PH</h1>
              <p className="text-sm text-gray-600 hidden sm:block">Corruption Reporting Platform</p>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6">
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
            >
              Home
            </Link>
            {currentUser && (
              <>
                <Link 
                  to="/map" 
                  className={`nav-link ${isActive('/map') ? 'active' : ''}`}
                >
                  Map
                </Link>
                <Link 
                  to="/request" 
                  className={`nav-link ${isActive('/request') ? 'active' : ''}`}
                >
                  Submit Report
                </Link>
              </>
            )}
            {userData?.role === 'admin' && (
              <Link 
                to="/admin" 
                className={`nav-link ${isActive('/admin') ? 'active' : ''}`}
              >
                Admin
              </Link>
            )}
            <a href="#" className="nav-link">
              About
            </a>
          </nav>
          
          {/* Desktop Auth */}
          <div className="hidden lg:flex items-center space-x-3">
            {currentUser ? (
              <UserMenu />
            ) : (
              <>
                <Link to="/signin" className="btn-secondary text-sm px-4 py-2">
                  Sign In
                </Link>
                <Link to="/signin" className="btn-primary text-sm px-4 py-2">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-600" />
            ) : (
              <Menu className="h-6 w-6 text-gray-600" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-2 pt-4">
              <Link 
                to="/" 
                className={`nav-link py-2 ${isActive('/') ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                Home
              </Link>
              {currentUser && (
                <>
                  <Link 
                    to="/map" 
                    className={`nav-link py-2 ${isActive('/map') ? 'active' : ''}`}
                    onClick={closeMobileMenu}
                  >
                    Map
                  </Link>
                  <Link 
                    to="/request" 
                    className={`nav-link py-2 ${isActive('/request') ? 'active' : ''}`}
                    onClick={closeMobileMenu}
                  >
                    Submit Report
                  </Link>
                </>
              )}
              {userData?.role === 'admin' && (
                <Link 
                  to="/admin" 
                  className={`nav-link py-2 ${isActive('/admin') ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Admin
                </Link>
              )}
              <a href="#" className="nav-link py-2" onClick={closeMobileMenu}>
                About
              </a>
            </nav>
            
            {/* Mobile Auth */}
            <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200 mt-4">
              {currentUser ? (
                <UserMenu />
              ) : (
                <>
                  <Link 
                    to="/signin" 
                    className="btn-secondary w-full text-center py-2"
                    onClick={closeMobileMenu}
                  >
                    Sign In
                  </Link>
                  <Link 
                    to="/signin" 
                    className="btn-primary w-full text-center py-2"
                    onClick={closeMobileMenu}
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
