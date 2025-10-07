import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { 
  Shield, 
  Users, 
  AlertTriangle, 
  BarChart3, 
  Settings, 
  FileText, 
  Download, 
  Eye, 
  Edit, 
  CheckCircle, 
  Clock, 
  XCircle,
  MapPin,
  Calendar,
  Phone,
  User,
  DollarSign
} from 'lucide-react'
import { collection, onSnapshot, query, orderBy, doc, updateDoc } from 'firebase/firestore'
import { db } from '../firebase/config'
import { Parser } from 'json2csv'
import EnhancedMapboxMap from '../components/Map/EnhancedMapboxMap'

const Admin = () => {
  const { userData } = useAuth()
  const [reports, setReports] = useState([])
  const [filteredReports, setFilteredReports] = useState([])
  const [activeTab, setActiveTab] = useState('pending')
  const [selectedReport, setSelectedReport] = useState(null)
  const [showReportDetails, setShowReportDetails] = useState(false)
  const [loading, setLoading] = useState(true)
  const [updatingStatus, setUpdatingStatus] = useState(null)

  // Load reports from Firestore
  useEffect(() => {
    const q = query(collection(db, 'reports'), orderBy('createdAt', 'desc'))
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const reportsData = []
      snapshot.forEach((doc) => {
        const data = doc.data()
        reportsData.push({
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate?.() || new Date()
        })
      })
      
      setReports(reportsData)
      setLoading(false)
    }, (error) => {
      console.error('Error loading reports:', error)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  // Filter reports based on active tab
  useEffect(() => {
    let filtered = reports

    switch (activeTab) {
      case 'pending':
        filtered = reports.filter(report => report.status === 'pending')
        break
      case 'active':
        filtered = reports.filter(report => report.status === 'under_investigation')
        break
      case 'resolved':
        filtered = reports.filter(report => report.status === 'verified')
        break
      default:
        filtered = reports
    }

    setFilteredReports(filtered)
  }, [reports, activeTab])

  // Update report status
  const updateReportStatus = async (reportId, newStatus) => {
    setUpdatingStatus(reportId)
    try {
      const reportRef = doc(db, 'reports', reportId)
      await updateDoc(reportRef, {
        status: newStatus,
        updatedAt: new Date()
      })
    } catch (error) {
      console.error('Error updating report status:', error)
    } finally {
      setUpdatingStatus(null)
    }
  }

  // Export reports to CSV
  const exportToCSV = () => {
    const fields = [
      { label: 'ID', value: 'id' },
      { label: 'Place', value: 'location' },
      { label: 'Urgency', value: 'urgency' },
      { label: 'Politician Sponsors', value: 'politicianSponsors' },
      { label: 'Project Budget', value: 'projectBudget' },
      { label: 'Status', value: 'status' },
      { label: 'Contact', value: 'contact' },
      { label: 'Notes', value: 'notes' },
      { label: 'Created At', value: 'createdAt' }
    ]

    const parser = new Parser({ fields })
    const csv = parser.parse(filteredReports)
    
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `corruption-reports-${activeTab}-${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    window.URL.revokeObjectURL(url)
  }

  // Get status badge color
  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'under_investigation':
        return 'bg-blue-100 text-blue-800'
      case 'verified':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  // Get urgency badge color
  const getUrgencyBadgeColor = (urgency) => {
    switch (urgency) {
      case 'phantom':
        return 'bg-red-100 text-red-800'
      case 'abandoned':
        return 'bg-orange-100 text-orange-800'
      case 'substandard':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  // Get status label
  const getStatusLabel = (status) => {
    switch (status) {
      case 'pending':
        return 'Pending'
      case 'under_investigation':
        return 'Under Investigation'
      case 'verified':
        return 'Verified'
      default:
        return 'Unknown'
    }
  }

  // Get urgency label
  const getUrgencyLabel = (urgency) => {
    switch (urgency) {
      case 'phantom':
        return 'Phantom/Fictional'
      case 'abandoned':
        return 'Abandoned/Dormant'
      case 'substandard':
        return 'Substandard/Unsafe'
      default:
        return 'Unknown'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-ghost-red p-2 rounded-lg">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Admin Dashboard
                </h1>
                <p className="text-gray-600">
                  Welcome, {userData?.name}! Manage corruption reports and platform.
                </p>
              </div>
            </div>
            
            <button
              onClick={exportToCSV}
              className="btn-primary flex items-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="bg-yellow-100 p-3 rounded-full">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Pending Reports</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {reports.filter(r => r.status === 'pending').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-full">
                <AlertTriangle className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Under Investigation</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {reports.filter(r => r.status === 'under_investigation').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Verified Reports</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {reports.filter(r => r.status === 'verified').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-full">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Reports</p>
                <p className="text-2xl font-semibold text-gray-900">{reports.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { key: 'pending', label: 'Pending', count: reports.filter(r => r.status === 'pending').length },
                { key: 'active', label: 'Active', count: reports.filter(r => r.status === 'under_investigation').length },
                { key: 'resolved', label: 'Resolved', count: reports.filter(r => r.status === 'verified').length }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.key
                      ? 'border-ghost-red text-ghost-red'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </nav>
          </div>

          {/* Reports Table */}
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-ghost-red"></div>
                <span className="ml-2 text-gray-600">Loading reports...</span>
              </div>
            ) : (
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Place
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Urgency
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Politician Sponsors
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Project Budget
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Notes
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Created At
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredReports.map((report) => (
                    <tr key={report.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">
                        {report.id.substring(0, 8)}...
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {report.location}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getUrgencyBadgeColor(report.urgency)}`}>
                          {getUrgencyLabel(report.urgency)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {report.politicianSponsors}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {report.projectBudget}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeColor(report.status)}`}>
                          {getStatusLabel(report.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {report.contact}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 max-w-xs">
                        <div className="truncate" title={report.notes || report.description}>
                          {report.notes || report.description || 'No notes provided'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {report.createdAt?.toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <button
                          onClick={() => {
                            setSelectedReport(report)
                            setShowReportDetails(true)
                          }}
                          className="text-ghost-red hover:text-red-700"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => updateReportStatus(report.id, 'under_investigation')}
                          disabled={updatingStatus === report.id || report.status === 'under_investigation'}
                          className="text-blue-600 hover:text-blue-700 disabled:opacity-50"
                        >
                          {updatingStatus === report.id ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                          ) : (
                            <Edit className="h-4 w-4" />
                          )}
                        </button>
                        <button
                          onClick={() => updateReportStatus(report.id, 'verified')}
                          disabled={updatingStatus === report.id || report.status === 'verified'}
                          className="text-green-600 hover:text-green-700 disabled:opacity-50"
                        >
                          {updatingStatus === report.id ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-green-600"></div>
                          ) : (
                            <CheckCircle className="h-4 w-4" />
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Report Details Modal */}
        {showReportDetails && selectedReport && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Report Details</h3>
                <button
                  onClick={() => setShowReportDetails(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Report Information */}
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Title</h4>
                    <p className="text-sm text-gray-900">{selectedReport.title}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Notes</h4>
                    <p className="text-sm text-gray-900">{selectedReport.notes || selectedReport.description || 'No notes provided'}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Location</h4>
                    <p className="text-sm text-gray-900">{selectedReport.location}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Politician Sponsors</h4>
                    <p className="text-sm text-gray-900">{selectedReport.politicianSponsors}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Project Budget</h4>
                    <p className="text-sm text-gray-900">{selectedReport.projectBudget}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Contact</h4>
                    <p className="text-sm text-gray-900">{selectedReport.contact}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Reported By</h4>
                    <p className="text-sm text-gray-900">{selectedReport.reportedBy}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Created At</h4>
                    <p className="text-sm text-gray-900">{selectedReport.createdAt?.toLocaleString()}</p>
                  </div>
                </div>

                {/* Image and Map */}
                <div className="space-y-4">
                  {selectedReport.imageURL && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 mb-2">Image</h4>
                      <img
                        src={selectedReport.imageURL}
                        alt="Report image"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    </div>
                  )}

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Location Map</h4>
                    <div className="h-48 rounded-lg overflow-hidden">
                      <EnhancedMapboxMap 
                        selectedLocation={{
                          latitude: selectedReport.latitude,
                          longitude: selectedReport.longitude,
                          address: selectedReport.location
                        }}
                        isSelectingLocation={false}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowReportDetails(false)}
                  className="btn-secondary"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    updateReportStatus(selectedReport.id, 'under_investigation')
                    setShowReportDetails(false)
                  }}
                  className="btn-primary"
                >
                  Start Investigation
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Admin
