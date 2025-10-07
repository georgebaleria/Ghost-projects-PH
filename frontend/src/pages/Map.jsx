import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { MapPin, Users, AlertTriangle, Activity, Plus, Database } from 'lucide-react'
import EnhancedMapboxMap from '../components/Map/EnhancedMapboxMap'
import { addSampleReports } from '../services/reportsService'

const Map = () => {
  const { userData } = useAuth()
  const [isAddingSamples, setIsAddingSamples] = useState(false)

  const handleAddSampleReports = async () => {
    setIsAddingSamples(true)
    try {
      const result = await addSampleReports()
      if (result.success) {
        alert('Sample reports added successfully!')
      } else {
        alert('Error adding sample reports: ' + result.error)
      }
    } catch (error) {
      alert('Error adding sample reports: ' + error.message)
    } finally {
      setIsAddingSamples(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Corruption Map
          </h1>
          <p className="text-gray-600">
            Welcome back, {userData?.name}! View and report corruption incidents across the Philippines.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="bg-red-100 p-3 rounded-full">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Active Reports</p>
                <p className="text-2xl font-semibold text-gray-900">1,247</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-full">
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Affected Areas</p>
                <p className="text-2xl font-semibold text-gray-900">89</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-full">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Community Members</p>
                <p className="text-2xl font-semibold text-gray-900">5,432</p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Map */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="mb-4">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Corruption Reports Map
            </h3>
            <p className="text-gray-600">
              Real-time corruption reports across the Philippines. Click on markers to view details.
            </p>
          </div>
          
          <EnhancedMapboxMap />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link to="/request" className="w-full btn-primary text-left block">
                Report New Corruption
              </Link>
              <button className="w-full btn-secondary text-left">
                View My Reports
              </button>
              <button className="w-full btn-secondary text-left">
                Search Reports
              </button>
              
              {/* Development/Testing Button */}
              <button
                onClick={handleAddSampleReports}
                disabled={isAddingSamples}
                className="w-full flex items-center justify-center space-x-2 bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50"
              >
                <Database className="h-4 w-4" />
                <span>{isAddingSamples ? 'Adding...' : 'Add Sample Reports'}</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Activity className="h-4 w-4 text-green-600" />
                <span className="text-sm text-gray-600">New report submitted in Quezon City</span>
              </div>
              <div className="flex items-center space-x-3">
                <Activity className="h-4 w-4 text-blue-600" />
                <span className="text-sm text-gray-600">Report verified in Makati</span>
              </div>
              <div className="flex items-center space-x-3">
                <Activity className="h-4 w-4 text-yellow-600" />
                <span className="text-sm text-gray-600">Investigation started in Pasig</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Map
