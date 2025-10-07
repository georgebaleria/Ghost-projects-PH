import React, { useState, useEffect, useRef, useCallback } from 'react'
import Map, { Marker, Popup } from 'react-map-gl'
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder'
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { 
  AlertTriangle, 
  ExternalLink, 
  Navigation, 
  Search, 
  Filter, 
  Eye, 
  EyeOff, 
  MapPin,
  X,
  CheckCircle
} from 'lucide-react'

const EnhancedMapboxMap = ({ onLocationSelect, selectedLocation, isSelectingLocation = false }) => {
  const [reports, setReports] = useState([])
  const [filteredReports, setFilteredReports] = useState([])
  const [selectedReport, setSelectedReport] = useState(null)
  const [totalReports, setTotalReports] = useState(0)
  const [loading, setLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)
  const [showMarkers, setShowMarkers] = useState(true)
  const [filters, setFilters] = useState({
    urgency: {
      phantom: true,
      abandoned: true,
      substandard: true
    },
    status: {
      pending: true,
      under_investigation: true,
      verified: true
    }
  })
  const [searchQuery, setSearchQuery] = useState('')
  const mapRef = useRef(null)
  const geocoderRef = useRef(null)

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

  // Filter reports based on current filters
  useEffect(() => {
    let filtered = reports

    // Filter by urgency
    const activeUrgencyFilters = Object.keys(filters.urgency).filter(key => filters.urgency[key])
    if (activeUrgencyFilters.length > 0) {
      filtered = filtered.filter(report => activeUrgencyFilters.includes(report.urgency))
    }

    // Filter by status
    const activeStatusFilters = Object.keys(filters.status).filter(key => filters.status[key])
    if (activeStatusFilters.length > 0) {
      filtered = filtered.filter(report => activeStatusFilters.includes(report.status))
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(report => 
        report.title?.toLowerCase().includes(query) ||
        report.description?.toLowerCase().includes(query) ||
        report.location?.toLowerCase().includes(query) ||
        report.politicianSponsors?.toLowerCase().includes(query)
      )
    }

    setFilteredReports(filtered)
  }, [reports, filters, searchQuery])

  // Handle marker click
  const handleMarkerClick = (report) => {
    if (isSelectingLocation) return
    setSelectedReport(report)
  }

  // Handle map click for manual pin placement
  const handleMapClick = useCallback((event) => {
    if (!isSelectingLocation) return
    
    const { lngLat } = event
    const location = {
      latitude: lngLat.lat,
      longitude: lngLat.lng,
      address: `Lat: ${lngLat.lat.toFixed(6)}, Lng: ${lngLat.lng.toFixed(6)}`
    }
    
    if (onLocationSelect) {
      onLocationSelect(location)
    }
  }, [isSelectingLocation, onLocationSelect])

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

  // Toggle filter
  const toggleFilter = (type, key) => {
    setFilters(prev => ({
      ...prev,
      [type]: {
        ...prev[type],
        [key]: !prev[type][key]
      }
    }))
  }

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      urgency: {
        phantom: true,
        abandoned: true,
        substandard: true
      },
      status: {
        pending: true,
        under_investigation: true,
        verified: true
      }
    })
    setSearchQuery('')
  }

  // Initialize geocoder
  useEffect(() => {
    if (!mapRef.current || !MAPBOX_TOKEN) return

    const geocoder = new MapboxGeocoder({
      accessToken: MAPBOX_TOKEN,
      mapboxgl: window.mapboxgl,
      placeholder: 'Search for a location...',
      countries: 'ph', // Limit to Philippines
      bbox: [116.9, 4.6, 126.6, 21.1], // Philippines bounding box
      proximity: { longitude: 121.7740, latitude: 12.8797 }
    })

    geocoder.on('result', (e) => {
      const { center, place_name } = e.result
      setSearchQuery(place_name)
    })

    geocoder.on('clear', () => {
      setSearchQuery('')
    })

    geocoderRef.current = geocoder
    mapRef.current.getMap().addControl(geocoder)

    return () => {
      if (geocoderRef.current && mapRef.current) {
        mapRef.current.getMap().removeControl(geocoderRef.current)
      }
    }
  }, [MAPBOX_TOKEN])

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
      {/* Map Controls */}
      <div className="absolute top-4 left-4 z-10 space-y-2">
        {/* Search and Filter Toggle */}
        <div className="flex space-x-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg shadow-lg text-sm font-medium transition-colors ${
              showFilters 
                ? 'bg-ghost-red text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Filter className="h-4 w-4" />
            <span>Filters</span>
          </button>
          
          <button
            onClick={() => setShowMarkers(!showMarkers)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg shadow-lg text-sm font-medium transition-colors ${
              showMarkers 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-600 text-white'
            }`}
          >
            {showMarkers ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            <span>{showMarkers ? 'Hide' : 'Show'} Markers</span>
          </button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-white rounded-lg shadow-lg p-4 w-80">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
              <button
                onClick={clearFilters}
                className="text-sm text-ghost-red hover:text-red-700"
              >
                Clear All
              </button>
            </div>

            {/* Search */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Reports
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, location, or politician..."
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ghost-red"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Urgency Filters */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Urgency Level</h4>
              <div className="space-y-2">
                {Object.entries(filters.urgency).map(([key, value]) => (
                  <label key={key} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={() => toggleFilter('urgency', key)}
                      className="rounded border-gray-300 text-ghost-red focus:ring-ghost-red"
                    />
                    <span className="text-sm text-gray-700 capitalize">
                      {key === 'phantom' ? 'Phantom/Fictional' : 
                       key === 'abandoned' ? 'Abandoned/Dormant' : 
                       'Substandard/Unsafe'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Status Filters */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Status</h4>
              <div className="space-y-2">
                {Object.entries(filters.status).map(([key, value]) => (
                  <label key={key} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={() => toggleFilter('status', key)}
                      className="rounded border-gray-300 text-ghost-red focus:ring-ghost-red"
                    />
                    <span className="text-sm text-gray-700 capitalize">
                      {getStatusLabel(key)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Results Count */}
            <div className="text-sm text-gray-600">
              Showing {filteredReports.length} of {totalReports} reports
            </div>
          </div>
        )}
      </div>

      {/* Total Reports Badge */}
      <div className="absolute top-4 right-4 z-10 bg-white rounded-lg shadow-lg px-4 py-2 border border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-ghost-red rounded-full animate-pulse"></div>
          <span className="text-sm font-semibold text-gray-900">
            {filteredReports.length} Reports
          </span>
        </div>
      </div>

      {/* Manual Pin Placement Instructions */}
      {isSelectingLocation && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
          <div className="text-center">
            <MapPin className="h-8 w-8 text-ghost-red mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-900">Click on the map to place a pin</p>
            <p className="text-xs text-gray-600">Select the exact location for your report</p>
          </div>
        </div>
      )}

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
        ref={mapRef}
        mapboxAccessToken={MAPBOX_TOKEN}
        initialViewState={PHILIPPINES_CENTER}
        style={{ width: '100%', height: '100%' }}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        attributionControl={false}
        onClick={handleMapClick}
        cursor={isSelectingLocation ? 'crosshair' : 'default'}
      >
        {/* Render markers for each filtered report */}
        {showMarkers && filteredReports.map((report) => (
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

        {/* Selected Location Pin */}
        {isSelectingLocation && selectedLocation && (
          <Marker
            longitude={selectedLocation.longitude}
            latitude={selectedLocation.latitude}
          >
            <div className="w-8 h-8 rounded-full border-4 border-white shadow-lg bg-ghost-red flex items-center justify-center">
              <CheckCircle className="h-4 w-4 text-white" />
            </div>
          </Marker>
        )}

        {/* Popup for selected report */}
        {selectedReport && !isSelectingLocation && (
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
                  <span className="text-gray-500">Politician:</span>
                  <span className="font-medium">{selectedReport.politicianSponsors}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Budget:</span>
                  <span className="font-medium">{selectedReport.projectBudget}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Status:</span>
                  <span className="font-medium capitalize">{selectedReport.status}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Reported:</span>
                  <span className="font-medium">
                    {selectedReport.timestamp?.toLocaleDateString()}
                  </span>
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

export default EnhancedMapboxMap
