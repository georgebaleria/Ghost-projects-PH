import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, Activity, Users, Shield, MapPin, Settings } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import FirebaseTest from './FirebaseTest'

const HomePage = () => {
  const { currentUser, userData } = useAuth()
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    // Check backend connection
    const checkConnection = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/health')
        if (response.ok) {
          setIsConnected(true)
        }
      } catch (error) {
        console.log('Backend not connected yet')
      }
    }
    
    checkConnection()
    const interval = setInterval(checkConnection, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <div className="bg-ghost-red p-4 rounded-full">
            <AlertTriangle className="h-16 w-16 text-white" />
          </div>
        </div>
        
        <h1 className="text-5xl font-bold text-ghost-dark mb-4">
          Ghost Projects PH
        </h1>
        
        <p className="text-xl text-ghost-gray mb-8 max-w-3xl mx-auto">
          Real-time corruption-stricken projects reporting platform for the Philippines
        </p>
        
        {/* Status Message */}
        <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg mb-8">
          <div className="flex items-center justify-center">
            <Activity className="h-5 w-5 mr-2" />
            <span className="font-semibold">Ghost Projects PH running successfully!</span>
          </div>
        </div>

        {/* Welcome Message for Authenticated Users */}
        {currentUser && (
          <div className="bg-blue-50 border border-blue-200 text-blue-800 px-6 py-4 rounded-lg mb-8">
            <div className="flex items-center justify-center">
              <Shield className="h-5 w-5 mr-2" />
              <span className="font-semibold">
                Welcome back, {userData?.name}! You're logged in as a {userData?.role}.
              </span>
            </div>
          </div>
        )}
        
        {/* Connection Status */}
        <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
          isConnected 
            ? 'bg-green-100 text-green-800' 
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          <div className={`w-2 h-2 rounded-full mr-2 ${
            isConnected ? 'bg-green-500' : 'bg-yellow-500'
          }`}></div>
          {isConnected ? 'Backend Connected' : 'Connecting to Backend...'}
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div className="card text-center">
          <Shield className="h-12 w-12 text-ghost-red mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Real-time Reporting</h3>
          <p className="text-ghost-gray">
            Report and track corruption-stricken projects as they happen
          </p>
        </div>
        
        <div className="card text-center">
          <Users className="h-12 w-12 text-ghost-red mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Community Driven</h3>
          <p className="text-ghost-gray">
            Crowdsourced reports from citizens across the Philippines
          </p>
        </div>
        
        <div className="card text-center">
          <Activity className="h-12 w-12 text-ghost-red mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Live Updates</h3>
          <p className="text-ghost-gray">
            Get instant notifications about project status changes
          </p>
        </div>
      </div>

      {/* Firebase Test Section */}
      <div className="mb-12">
        <FirebaseTest />
      </div>

      {/* Call to Action */}
      <div className="text-center">
        {currentUser ? (
          <div className="space-y-4">
            <div className="flex justify-center space-x-4">
              <Link to="/map" className="btn-primary text-lg px-8 py-3 flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span>Go to Map</span>
              </Link>
              <Link to="/request" className="btn-secondary text-lg px-8 py-3 flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5" />
                <span>Submit Report</span>
              </Link>
              {userData?.role === 'admin' && (
                <Link to="/admin" className="btn-secondary text-lg px-8 py-3 flex items-center space-x-2">
                  <Settings className="h-5 w-5" />
                  <span>Admin Panel</span>
                </Link>
              )}
            </div>
            <p className="text-gray-600">
              Access your personalized dashboard and reporting tools
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-center space-x-4">
              <Link to="/signin" className="btn-primary text-lg px-8 py-3">
                Sign In to Continue
              </Link>
              <button className="btn-secondary text-lg px-8 py-3">
                Learn More
              </button>
            </div>
            <p className="text-gray-600">
              Sign in to access the corruption reporting map and submit reports
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default HomePage
