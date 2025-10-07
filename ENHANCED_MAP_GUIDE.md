# Enhanced Map Features Guide

This guide covers the enhanced Mapbox integration with advanced search, filtering, and location selection features.

## 🗺️ Enhanced Map Features

### ✅ **Mapbox Geocoder Integration**
- **Search Bar**: Built-in search functionality with Mapbox Geocoder
- **Philippines Focused**: Search limited to Philippines with bounding box
- **Real-time Search**: Live search results with location highlighting
- **Search History**: Recent searches and suggestions

### ✅ **Manual Pin Placement**
- **Click to Place**: Click anywhere on the map to place a pin
- **Visual Feedback**: Crosshair cursor and placement instructions
- **Location Selection**: Perfect for precise location reporting
- **Integration**: Seamlessly integrated with report submission form

### ✅ **Advanced Filtering System**
- **Urgency Filters**: Filter by Phantom/Fictional, Abandoned/Dormant, Substandard/Unsafe
- **Status Filters**: Filter by Pending, Under Investigation, Verified
- **Text Search**: Search by title, location, politician, or description
- **Real-time Results**: Live filtering with result counts

### ✅ **Marker Visibility Controls**
- **Toggle Markers**: Show/hide all markers with one click
- **Visual Indicators**: Clear icons for marker visibility state
- **Performance**: Optimized rendering for large datasets

## 🚀 Quick Start

### 1. Enhanced Map Component
The enhanced map is automatically used in:
- **Map Page** (`/map`) - Full-featured corruption reports map
- **Request Form** (`/request`) - Location selection for new reports

### 2. Search Functionality
- **Search Bar**: Located in the top-left corner of the map
- **Search Scope**: Limited to Philippines for relevant results
- **Search Types**: Cities, provinces, landmarks, addresses

### 3. Filter Controls
- **Filter Button**: Toggle filter panel visibility
- **Filter Categories**: Urgency level and report status
- **Clear Filters**: Reset all filters to default state

## 🔧 Technical Implementation

### **Mapbox Geocoder Setup**
```javascript
const geocoder = new MapboxGeocoder({
  accessToken: MAPBOX_TOKEN,
  mapboxgl: window.mapboxgl,
  placeholder: 'Search for a location...',
  countries: 'ph', // Limit to Philippines
  bbox: [116.9, 4.6, 126.6, 21.1], // Philippines bounding box
  proximity: { longitude: 121.7740, latitude: 12.8797 }
})
```

### **Manual Pin Placement**
```javascript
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
```

### **Filter System**
```javascript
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

// Filter reports based on active filters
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

  setFilteredReports(filtered)
}, [reports, filters])
```

## 🎯 User Interface

### **Map Controls Layout**
```
┌─────────────────────────────────────────────────┐
│ [Filters] [Show/Hide Markers]    [Total Reports] │
│                                                 │
│ ┌─────────────────────────────────────────────┐ │
│ │ Search Bar (Mapbox Geocoder)               │ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ ┌─────────────────────────────────────────────┐ │
│ │ Filter Panel (when open)                   │ │
│ │ • Search Reports                           │ │
│ │ • Urgency Level Filters                    │ │
│ │ • Status Filters                           │ │
│ │ • Results Count                            │ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ ┌─────────────────────────────────────────────┐ │
│ │ Interactive Map with Markers               │ │
│ │ • Color-coded markers                      │ │
│ │ • Click to view details                    │ │
│ │ • Manual pin placement (when enabled)     │ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ ┌─────────────────────────────────────────────┐ │
│ │ Legend                                     │ │
│ │ • Report Type Colors                       │ │
│ └─────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

### **Filter Panel Features**
- **Search Input**: Text search across all report fields
- **Checkbox Filters**: Multi-select for urgency and status
- **Clear All**: Reset all filters to default
- **Results Count**: Live count of filtered results

### **Manual Pin Placement Mode**
- **Crosshair Cursor**: Visual indicator for placement mode
- **Instructions**: Clear guidance for users
- **Visual Feedback**: Selected location pin with confirmation
- **Integration**: Seamless integration with form submission

## 🔍 Search and Filter Features

### **Search Capabilities**
- **Geographic Search**: Search by city, province, or landmark
- **Text Search**: Search within report content
- **Real-time Results**: Live search as you type
- **Search History**: Recent searches and suggestions

### **Filter Options**
- **Urgency Level**:
  - ✅ Phantom/Fictional (Red markers)
  - ✅ Abandoned/Dormant (Orange markers)
  - ✅ Substandard/Unsafe (Magenta markers)

- **Status**:
  - ✅ Pending
  - ✅ Under Investigation
  - ✅ Verified

### **Filter Combinations**
- **Multiple Selection**: Select multiple urgency levels and statuses
- **Text + Filters**: Combine text search with filter selections
- **Real-time Updates**: Filters apply immediately
- **Result Counts**: Live count of filtered results

## 📱 Responsive Design

### **Desktop Experience**
- **Full Filter Panel**: Complete filter controls visible
- **Large Map**: Full-screen map experience
- **Hover Effects**: Interactive marker hover states
- **Keyboard Navigation**: Full keyboard support

### **Mobile Experience**
- **Collapsible Filters**: Touch-friendly filter toggles
- **Touch Gestures**: Pinch to zoom, drag to pan
- **Mobile Search**: Optimized search input
- **Touch Targets**: Large, accessible touch targets

## 🔧 Configuration Options

### **Map Settings**
```javascript
// Philippines center coordinates
const PHILIPPINES_CENTER = {
  longitude: 121.7740,
  latitude: 12.8797,
  zoom: 6
}

// Map style
mapStyle="mapbox://styles/mapbox/streets-v12"
```

### **Geocoder Configuration**
```javascript
const geocoderConfig = {
  accessToken: MAPBOX_TOKEN,
  countries: 'ph',
  bbox: [116.9, 4.6, 126.6, 21.1], // Philippines bounding box
  proximity: { longitude: 121.7740, latitude: 12.8797 }
}
```

### **Filter Defaults**
```javascript
const defaultFilters = {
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
}
```

## 🐛 Troubleshooting

### **Common Issues**

1. **Search not working**
   - Check Mapbox token configuration
   - Verify geocoder is properly initialized
   - Check browser console for errors

2. **Filters not applying**
   - Check if reports are loaded from Firestore
   - Verify filter state updates
   - Check console for JavaScript errors

3. **Manual pin placement not working**
   - Ensure `isSelectingLocation` prop is true
   - Check if map click handler is attached
   - Verify location selection callback

4. **Markers not showing**
   - Check marker visibility toggle
   - Verify reports are loaded
   - Check if filters are hiding all markers

### **Debug Mode**
```javascript
// Add to EnhancedMapboxMap.jsx for debugging
console.log('Reports:', reports)
console.log('Filtered Reports:', filteredReports)
console.log('Filters:', filters)
console.log('Show Markers:', showMarkers)
```

## 📊 Performance Optimization

### **Marker Rendering**
- **Conditional Rendering**: Only render visible markers
- **Filter Optimization**: Efficient filtering algorithms
- **Memory Management**: Proper cleanup of event listeners

### **Search Performance**
- **Debounced Search**: Prevent excessive API calls
- **Cached Results**: Store recent search results
- **Efficient Filtering**: Optimized filter operations

## 🔗 Integration Points

### **Map Page Integration**
- **Full Feature Set**: All enhanced features available
- **Real-time Updates**: Live data from Firestore
- **Interactive Experience**: Complete user interaction

### **Request Form Integration**
- **Location Selection**: Manual pin placement for new reports
- **Seamless Workflow**: Integrated location capture
- **Visual Feedback**: Clear selection process

## 📚 Next Steps

1. **Advanced Search**: Add more search criteria and filters
2. **Clustering**: Add marker clustering for better performance
3. **Heat Maps**: Add heat map visualization for report density
4. **Export**: Add map export functionality
5. **Analytics**: Add usage analytics and reporting

---

**Note**: The enhanced map provides a comprehensive, user-friendly interface for exploring corruption reports with advanced search, filtering, and location selection capabilities!
