# Mapbox Integration Setup Guide

This guide will help you set up Mapbox for the Ghost Projects PH interactive map.

## 🗺️ Mapbox Features Implemented

### ✅ **Interactive Map**
- **Philippines Centered**: Map centered on Philippines with appropriate zoom level
- **Real-time Markers**: Firestore reports displayed as interactive markers
- **Color-coded Urgency**: Different colors for different report types
- **Interactive Popups**: Click markers to view report details
- **Navigation Integration**: Open locations in Google Maps and Waze

### ✅ **Report Types & Colors**
- **🔴 Red (Phantom/Fictional)**: Reports of non-existent or fake projects
- **🟠 Orange (Abandoned/Dormant)**: Projects that were started but abandoned
- **🟣 Magenta (Substandard/Unsafe)**: Projects with safety or quality issues

### ✅ **Interactive Features**
- **Total Reports Badge**: Live count of active reports
- **Report Legend**: Color-coded legend for report types
- **Navigation Buttons**: Direct links to Google Maps and Waze
- **Real-time Updates**: Live updates from Firestore

## 🚀 Quick Start

### 1. Get Mapbox Access Token

1. Go to [Mapbox](https://www.mapbox.com/)
2. Sign up for a free account
3. Go to your [Account page](https://account.mapbox.com/)
4. Copy your **Default public token**

### 2. Configure Environment Variables

1. Copy the environment example:
   ```bash
   cp frontend/env.example frontend/.env
   ```

2. Add your Mapbox token to `frontend/.env`:
   ```env
   VITE_MAPBOX_ACCESS_TOKEN=pk.eyJ1IjoieW91cnVzZXJuYW1lIiwiYSI6ImNsb2Rhd2Rhd2QwMDAwMDAwMDAwMDAwMDAwIn0.yourtokenhere
   ```

### 3. Install Dependencies

```bash
# Install Mapbox dependencies
cd frontend
npm install mapbox-gl react-map-gl
```

### 4. Test the Map

1. Start the application:
   ```bash
   npm run dev
   ```

2. Navigate to `/map` (requires authentication)
3. Click "Add Sample Reports" to populate the map with test data
4. Click on markers to view report details

## 🎯 Map Features

### **Interactive Markers**
- **Click to View**: Click any marker to see report details
- **Color Coding**: Markers are color-coded by urgency level
- **Hover Effects**: Markers scale on hover for better UX

### **Report Popups**
- **Report Details**: Title, description, location, status
- **Navigation Links**: 
  - "Open in Google Maps" - Opens location in Google Maps
  - "Open in Waze" - Opens location in Waze for navigation
- **Urgency Badge**: Color-coded urgency level display

### **Real-time Updates**
- **Live Data**: Reports update in real-time from Firestore
- **Total Count**: Badge shows total active reports
- **Automatic Refresh**: New reports appear automatically

## 🔧 Configuration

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

### **Color Coding**
```javascript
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
```

## 📊 Sample Data Structure

The map expects reports in Firestore with this structure:

```javascript
{
  title: "Report Title",
  description: "Detailed description",
  location: "City, Province",
  latitude: 14.5995,
  longitude: 120.9842,
  urgency: "phantom", // phantom, abandoned, substandard
  status: "under_investigation",
  category: "infrastructure",
  estimatedCost: "₱50M",
  reportedBy: "Anonymous Citizen",
  evidence: ["photos", "documents"],
  tags: ["road construction", "overpricing"],
  timestamp: "2024-01-01T00:00:00.000Z"
}
```

## 🛠️ Development

### **Adding New Reports**
```javascript
import { addReport } from '../services/reportsService'

const newReport = {
  title: "New Corruption Report",
  description: "Description of the corruption",
  location: "Manila, Metro Manila",
  latitude: 14.5995,
  longitude: 120.9842,
  urgency: "phantom",
  status: "pending",
  category: "infrastructure",
  estimatedCost: "₱100M",
  reportedBy: "Citizen Reporter",
  evidence: ["photos"],
  tags: ["corruption", "infrastructure"]
}

await addReport(newReport)
```

### **Customizing Map Style**
```javascript
// Change map style in MapboxMap.jsx
mapStyle="mapbox://styles/mapbox/satellite-v9" // Satellite view
mapStyle="mapbox://styles/mapbox/dark-v11"     // Dark theme
mapStyle="mapbox://styles/mapbox/light-v11"    // Light theme
```

### **Adding Custom Markers**
```javascript
// Add custom marker icons
<Marker longitude={lng} latitude={lat}>
  <div className="custom-marker">
    <img src="/custom-icon.png" alt="Custom Marker" />
  </div>
</Marker>
```

## 🐛 Troubleshooting

### **Common Issues**

1. **"Mapbox token not configured" error**
   - Check if `VITE_MAPBOX_ACCESS_TOKEN` is set in `.env`
   - Restart the development server after adding the token

2. **Map not loading**
   - Verify Mapbox token is valid
   - Check browser console for errors
   - Ensure Mapbox CSS is loaded

3. **Markers not appearing**
   - Check Firestore connection
   - Verify reports have correct latitude/longitude
   - Check browser console for Firestore errors

4. **Popup not working**
   - Ensure report data has required fields
   - Check if latitude/longitude are valid numbers

### **Debug Mode**
```javascript
// Add to MapboxMap.jsx for debugging
console.log('Reports:', reports)
console.log('Selected Report:', selectedReport)
console.log('Mapbox Token:', MAPBOX_TOKEN)
```

## 📱 Mobile Responsiveness

The map is fully responsive and works on:
- **Desktop**: Full interactive experience
- **Tablet**: Touch-friendly markers and popups
- **Mobile**: Optimized for touch interaction

## 🔒 Security Considerations

- **Public Token**: Mapbox public tokens are safe to use in frontend
- **Rate Limits**: Free tier has usage limits
- **Data Privacy**: Report locations are stored in Firestore

## 📚 Next Steps

1. **Custom Map Styles**: Create custom map styles for the Philippines
2. **Clustering**: Add marker clustering for better performance
3. **Heat Maps**: Add heat map visualization for report density
4. **Filters**: Add filters for report types and status
5. **Search**: Add location search functionality

## 🔗 Useful Links

- [Mapbox Documentation](https://docs.mapbox.com/)
- [React Map GL Documentation](https://visgl.github.io/react-map-gl/)
- [Mapbox GL JS API](https://docs.mapbox.com/mapbox-gl-js/api/)
- [Mapbox Styles](https://docs.mapbox.com/api/maps/styles/)

---

**Note**: Remember to keep your Mapbox token secure and monitor your usage to avoid exceeding free tier limits!
