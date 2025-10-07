# Admin Dashboard Guide

This guide covers the comprehensive admin dashboard for managing corruption reports with advanced features.

## 🔐 Admin Dashboard Features

### ✅ **Role-Based Access Control**
- **Admin Only**: Dashboard accessible only to users with "admin" role
- **Route Protection**: Automatic redirect for non-admin users
- **Secure Access**: Protected by authentication and role verification

### ✅ **Comprehensive Table View**
- **All Required Columns**: ID, Place, Urgency, Politician, Budget, Status, Contact, CreatedAt
- **Real-time Data**: Live updates from Firestore
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Sortable Columns**: Click headers to sort data

### ✅ **Advanced Filtering System**
- **Tab-based Filters**: Pending, Active (Under Investigation), Resolved
- **Live Counts**: Real-time count of reports in each category
- **Status-based Filtering**: Automatic filtering by report status
- **Visual Indicators**: Clear tab highlighting for active filter

### ✅ **Status Management**
- **Update Status**: Change report status with one click
- **Status Options**: Pending → Under Investigation → Verified
- **Visual Feedback**: Loading states and success indicators
- **Batch Operations**: Update multiple reports efficiently

### ✅ **Report Details Modal**
- **Complete Information**: All report details in organized layout
- **Image Preview**: Display uploaded images with proper sizing
- **Map Integration**: Interactive map showing report location
- **Action Buttons**: Quick actions for status updates

### ✅ **CSV Export Functionality**
- **Filtered Export**: Export only visible/filtered reports
- **Complete Data**: All relevant fields included in export
- **Automatic Naming**: Files named with date and filter type
- **Download Ready**: Instant download with proper CSV formatting

## 🚀 Quick Start

### 1. Access Admin Dashboard
- Navigate to `/admin` (requires admin role)
- Or click "Admin Panel" in navigation menu
- Dashboard loads with real-time data from Firestore

### 2. Filter Reports
- **Pending Tab**: Shows reports with "pending" status
- **Active Tab**: Shows reports with "under_investigation" status  
- **Resolved Tab**: Shows reports with "verified" status
- **Live Counts**: See number of reports in each category

### 3. Manage Reports
- **View Details**: Click eye icon to see full report details
- **Update Status**: Click edit/check icons to change status
- **Export Data**: Click "Export CSV" to download filtered reports

## 🔧 Technical Implementation

### **Role-Based Access Control**
```javascript
// Route protection in App.jsx
<Route 
  path="/admin" 
  element={
    <ProtectedRoute requireAuth={true} requireRole="admin">
      <Admin />
    </ProtectedRoute>
  } 
/>
```

### **Real-time Data Loading**
```javascript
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
  })

  return () => unsubscribe()
}, [])
```

### **Status Update Function**
```javascript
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
```

### **CSV Export Implementation**
```javascript
const exportToCSV = () => {
  const fields = [
    { label: 'ID', value: 'id' },
    { label: 'Title', value: 'title' },
    { label: 'Place', value: 'location' },
    { label: 'Politician Sponsors', value: 'politicianSponsors' },
    { label: 'Project Budget', value: 'projectBudget' },
    { label: 'Urgency', value: 'urgency' },
    { label: 'Status', value: 'status' },
    { label: 'Contact', value: 'contact' },
    { label: 'Reported By', value: 'reportedBy' },
    { label: 'Created At', value: 'createdAt' },
    { label: 'Description', value: 'description' }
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
```

## 📊 Dashboard Components

### **Header Section**
- **Admin Welcome**: Personalized greeting with user name
- **Export Button**: CSV export functionality
- **Real-time Stats**: Live count of reports by status

### **Statistics Cards**
- **Pending Reports**: Yellow card with clock icon
- **Under Investigation**: Blue card with alert icon
- **Verified Reports**: Green card with checkmark icon
- **Total Reports**: Purple card with file icon

### **Tab Navigation**
- **Pending Tab**: Reports awaiting review
- **Active Tab**: Reports under investigation
- **Resolved Tab**: Verified and completed reports
- **Live Counts**: Real-time numbers in tab labels

### **Reports Table**
- **ID Column**: Shortened report ID for easy reference
- **Place Column**: Location of the corruption incident
- **Urgency Column**: Color-coded urgency badges
- **Politician Column**: Names of involved politicians
- **Budget Column**: Project budget amounts
- **Status Column**: Current status with color coding
- **Contact Column**: Reporter contact information
- **Created At Column**: Report submission date
- **Actions Column**: View, edit, and verify buttons

### **Report Details Modal**
- **Two-Column Layout**: Information and media side-by-side
- **Complete Details**: All report information organized
- **Image Preview**: Full-size image display
- **Interactive Map**: Location visualization
- **Action Buttons**: Quick status updates

## 🎯 User Interface Features

### **Table Design**
- **Responsive Layout**: Adapts to different screen sizes
- **Hover Effects**: Row highlighting on mouse over
- **Color-coded Badges**: Visual status and urgency indicators
- **Action Icons**: Intuitive buttons for common actions

### **Status Management**
- **Visual Feedback**: Loading spinners during updates
- **Disabled States**: Prevent duplicate actions
- **Success Indicators**: Clear confirmation of changes
- **Error Handling**: Graceful error management

### **Export Functionality**
- **Filtered Export**: Only export visible reports
- **Automatic Naming**: Date and filter-based file names
- **Complete Data**: All relevant fields included
- **Instant Download**: No server processing required

## 🔍 Filter and Search Features

### **Tab-based Filtering**
- **Pending**: `status === 'pending'`
- **Active**: `status === 'under_investigation'`
- **Resolved**: `status === 'verified'`
- **Real-time Updates**: Automatic filtering on tab change

### **Status Badge Colors**
- **Pending**: Yellow background with yellow text
- **Under Investigation**: Blue background with blue text
- **Verified**: Green background with green text

### **Urgency Badge Colors**
- **Phantom/Fictional**: Red background with red text
- **Abandoned/Dormant**: Orange background with orange text
- **Substandard/Unsafe**: Purple background with purple text

## 📱 Responsive Design

### **Desktop Experience**
- **Full Table View**: All columns visible
- **Hover Interactions**: Rich hover effects
- **Large Action Buttons**: Easy clicking
- **Side-by-side Modal**: Information and media layout

### **Tablet Experience**
- **Responsive Table**: Horizontal scrolling when needed
- **Touch-friendly Buttons**: Large touch targets
- **Optimized Modal**: Full-screen on smaller tablets
- **Gesture Support**: Swipe and touch interactions

### **Mobile Experience**
- **Stacked Layout**: Information organized vertically
- **Touch Navigation**: Easy tab switching
- **Mobile Modal**: Full-screen report details
- **Optimized Actions**: Large, accessible buttons

## 🔒 Security Features

### **Role Verification**
- **Authentication Required**: Must be logged in
- **Admin Role Check**: Only admin users can access
- **Route Protection**: Automatic redirect for unauthorized users
- **Session Management**: Secure session handling

### **Data Protection**
- **Read-only Access**: Admins can view but not delete reports
- **Status Updates Only**: Limited to status changes
- **Audit Trail**: Status changes are logged
- **Secure Export**: CSV generation on client-side

## 🐛 Troubleshooting

### **Common Issues**

1. **"Access Denied" error**
   - Check if user has admin role
   - Verify authentication status
   - Check Firestore security rules

2. **Reports not loading**
   - Check Firestore connection
   - Verify database permissions
   - Check browser console for errors

3. **Status updates failing**
   - Check Firestore write permissions
   - Verify report ID exists
   - Check network connection

4. **CSV export not working**
   - Check if json2csv is installed
   - Verify browser supports downloads
   - Check for JavaScript errors

### **Debug Mode**
```javascript
// Add to Admin.jsx for debugging
console.log('Reports:', reports)
console.log('Filtered Reports:', filteredReports)
console.log('Active Tab:', activeTab)
console.log('User Data:', userData)
```

## 📚 Next Steps

1. **Advanced Filtering**: Add more filter options (date range, urgency, etc.)
2. **Bulk Operations**: Select multiple reports for batch updates
3. **Report Analytics**: Add charts and statistics
4. **User Management**: Admin interface for user management
5. **Audit Logs**: Track all admin actions and changes

## 🔗 Integration Points

### **Firestore Integration**
- **Real-time Updates**: Live data synchronization
- **Status Management**: Direct database updates
- **Data Export**: Client-side CSV generation

### **Map Integration**
- **Location Visualization**: Interactive map in report details
- **Pin Placement**: Visual location representation
- **Geographic Context**: Better understanding of incidents

### **Authentication Integration**
- **Role-based Access**: Secure admin-only access
- **User Context**: Personalized dashboard experience
- **Session Management**: Secure session handling

---

**Note**: The admin dashboard provides comprehensive report management with real-time updates, advanced filtering, and secure data export capabilities!
