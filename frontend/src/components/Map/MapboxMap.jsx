import React, { useState, useEffect, useRef } from 'react'
import Map, { Marker, Popup } from 'react-map-gl'
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { AlertTriangle, ExternalLink, Navigation } from 'lucide-react'

const MapboxMap = () => {
  const [reports, setReports] = useState([])
  const [selectedReport, setSelectedReport] = useState(null)
  const [totalReports, setTotalReports] = useState(0)
  const [loading, setLoading] = useState(true)

  // Mapbox configuration
  const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN

  // Philippines center coordinates
  const PHILIPPINES_CENTER = {
    longitude: 121.7740,
    latitude: 12.8797,
    zoom: 6
  }

  // Color coding for urgency levels
  const getMarkerColor = (urgency) => {
    switch (urgency) {
      case 'phantom':
      case 'fictional':
        return '#DC2626' // Red
      case 'abandoned':
      case 'dormant':
        return '#EA580C' // Orange
      case 'substandard':
      case 'unsafe':
        return '#C026D3' // Magenta
      default:
        return '#6B7280' // Gray
    }
  }

  // Get urgency label
  const getUrgencyLabel = (urgency) => {
    switch (urgency) {
      case 'phantom':
      case 'fictional':
        return 'Phantom/Fictional'
      case 'abandoned':
      case 'dormant':
        return 'Abandoned/Dormant'
      case 'substandard':
      case 'unsafe':
        return 'Substandard/Unsafe'
      default:
        return 'Unknown'
    }
  }

  // Load reports from Firestore
  useEffect(() => {
    const q = query(collection(db, 'reports'), orderBy('timestamp', 'desc'))
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const reportsData = []
      snapshot.forEach((doc) => {
        const data = doc.data()
        reportsData.push({
          id: doc.id,
          ...data,
          timestamp: data.timestamp?.toDate?.() || new Date()
        })
      })
      
      setReports(reportsData)
      setTotalReports(reportsData.length)
      setLoading(false)
    }, (error) => {
      console.error('Error loading reports:', error)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  // Handle marker click
  const handleMarkerClick = (report) => {
    setSelectedReport(report)
  }

  // Handle popup close
  const handlePopupClose = () => {
    setSelectedReport(null)
  }

  // Open in Google Maps
  const openInGoogleMaps = (lat, lng, title) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
    window.open(url, '_blank')
  }

  // Open in Waze
  const openInWaze = (lat, lng) => {
    const url = `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`
    window.open(url, '_blank')
  }

  if (!MAPBOX_TOKEN) {
    return (
      <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Mapbox token not configured</p>
          <p className="text-sm text-gray-500">Please add VITE_MAPBOX_ACCESS_TOKEN to your .env file</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-96 rounded-lg overflow-hidden">
      {/* Total Reports Badge */}
      <div className="absolute top-4 right-4 z-10 bg-white rounded-lg shadow-lg px-4 py-2 border border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-ghost-red rounded-full animate-pulse"></div>
          <span className="text-sm font-semibold text-gray-900">
            {totalReports} Active Reports
          </span>
        </div>
      </div>

      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-ghost-red mx-auto mb-2"></div>
            <p className="text-gray-600">Loading reports...</p>
          </div>
        </div>
      )}

      {/* Mapbox Map */}
      <Map
        mapboxAccessToken={MAPBOX_TOKEN}
        initialViewState={PHILIPPINES_CENTER}
        style={{ width: '100%', height: '100%' }}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        attributionControl={false}
      >
        {/* Render markers for each report */}
        {reports.map((report) => (
          <Marker
            key={report.id}
            longitude={report.longitude}
            latitude={report.latitude}
            onClick={() => handleMarkerClick(report)}
          >
            <div
              className="w-6 h-6 rounded-full border-2 border-white shadow-lg cursor-pointer transform hover:scale-110 transition-transform"
              style={{ backgroundColor: getMarkerColor(report.urgency) }}
              title={`${report.title} - ${getUrgencyLabel(report.urgency)}`}
            />
          </Marker>
        ))}

        {/* Popup for selected report */}
        {selectedReport && (
          <Popup
            longitude={selectedReport.longitude}
            latitude={selectedReport.latitude}
            onClose={handlePopupClose}
            closeButton={true}
            closeOnClick={false}
            className="custom-popup"
          >
            <div className="p-4 max-w-sm">
              {/* Report Header */}
              <div className="mb-3">
                <div className="flex items-center space-x-2 mb-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: getMarkerColor(selectedReport.urgency) }}
                  />
                  <span className="text-xs font-semibold text-gray-600 uppercase">
                    {getUrgencyLabel(selectedReport.urgency)}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {selectedReport.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {selectedReport.description}
                </p>
              </div>

              {/* Report Details */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Location:</span>
                  <span className="font-medium">{selectedReport.location}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Reported:</span>
                  <span className="font-medium">
                    {selectedReport.timestamp?.toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Status:</span>
                  <span className="font-medium capitalize">{selectedReport.status}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <button
                  onClick={() => openInGoogleMaps(
                    selectedReport.latitude,
                    selectedReport.longitude,
                    selectedReport.title
                  )}
                  className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open in Google Maps</span>
                </button>
                
                <button
                  onClick={() => openInWaze(
                    selectedReport.latitude,
                    selectedReport.longitude
                  )}
                  className="w-full flex items-center justify-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Open in Waze</span>
                </button>
              </div>
            </div>
          </Popup>
        )}
      </Map>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Report Types</h4>
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-600"></div>
            <span className="text-xs text-gray-600">Phantom/Fictional</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-orange-600"></div>
            <span className="text-xs text-gray-600">Abandoned/Dormant</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-purple-600"></div>
            <span className="text-xs text-gray-600">Substandard/Unsafe</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MapboxMap
