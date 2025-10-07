# Ghost Projects PH

A real-time, corruption-stricken projects reporting platform for the Philippines with authentication, data collection, and live updates.

## 🏗️ Project Structure

```
ghost-projects-ph/
├── backend/                 # Node.js + Express backend
│   ├── server.js           # Main server file
│   ├── config.js           # Configuration settings
│   ├── package.json        # Backend dependencies
│   └── routes/             # API routes (to be added)
├── frontend/               # React + Vite + TailwindCSS frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── HomePage.jsx
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   ├── App.jsx         # Main App component
│   │   ├── main.jsx        # React entry point
│   │   └── index.css       # TailwindCSS styles
│   ├── index.html          # HTML template
│   ├── package.json        # Frontend dependencies
│   ├── vite.config.js      # Vite configuration
│   ├── tailwind.config.js   # TailwindCSS configuration
│   └── postcss.config.js   # PostCSS configuration
├── package.json            # Root package.json with scripts
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm (v8 or higher)

### Installation

1. **Install all dependencies:**
   ```bash
   npm run install-all
   ```

2. **Start both frontend and backend simultaneously:**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on `http://localhost:5000`
   - Frontend development server on `http://localhost:5173`

### Alternative: Run separately

**Backend only:**
```bash
npm run server
# or
cd backend && npm start
```

**Frontend only:**
```bash
npm run client
# or
cd frontend && npm run dev
```

## 🎯 Features

- ✅ **Real-time Updates**: Socket.io integration for live corruption reports
- ✅ **Modern Frontend**: React + Vite + TailwindCSS
- ✅ **RESTful API**: Express.js backend with health checks
- ✅ **Responsive Design**: Mobile-first approach
- ✅ **Authentication Ready**: JWT and bcrypt setup
- ✅ **Database Ready**: Mongoose integration prepared

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Socket.io Client** - Real-time communication
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Socket.io** - Real-time communication
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📱 Homepage Features

The homepage displays:
- ✅ "Ghost Projects PH running successfully!" message
- ✅ Real-time backend connection status
- ✅ Feature showcase cards
- ✅ Call-to-action buttons
- ✅ Responsive header and footer

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm run dev  # Vite dev server with hot reload
```

## 🌐 API Endpoints

- `GET /` - Root endpoint
- `GET /api/health` - Health check endpoint

## 📦 Scripts

- `npm run dev` - Start both frontend and backend
- `npm run server` - Start backend only
- `npm run client` - Start frontend only
- `npm run install-all` - Install all dependencies

## 🔥 Firebase Integration

The app now includes Firebase integration with:

- ✅ **Firestore Database**: Real-time document storage
- ✅ **Firebase Authentication**: User management
- ✅ **Firebase Storage**: File uploads
- ✅ **Backend API**: Firebase Admin SDK integration
- ✅ **Frontend SDK**: Firebase client integration
- ✅ **Test Components**: Firestore connection testing

### Firebase Setup

1. Follow the detailed setup guide in `FIREBASE_SETUP.md`
2. Configure your Firebase project credentials
3. Test the integration using the built-in test components

## 🔐 Authentication System

The app includes a complete authentication system with:

- ✅ **Google Sign-In**: One-click authentication
- ✅ **Email/Password**: Traditional authentication
- ✅ **User Roles**: "user" and "admin" roles
- ✅ **Route Protection**: Role-based access control
- ✅ **User Data Storage**: Firestore user documents
- ✅ **Automatic Routing**: Users → `/map`, Admins → `/admin`

### Authentication Setup

1. Follow the detailed guide in `AUTHENTICATION_SETUP.md`
2. Enable authentication providers in Firebase Console
3. Configure user roles and test the system

## 🗺️ Enhanced Interactive Map

The app features an advanced Mapbox map with:

- ✅ **Philippines Centered**: Map focused on the Philippines
- ✅ **Real-time Markers**: Firestore reports as interactive markers
- ✅ **Color-coded Urgency**: Red (Phantom), Orange (Abandoned), Magenta (Substandard)
- ✅ **Interactive Popups**: Click markers for report details
- ✅ **Navigation Integration**: Google Maps and Waze integration
- ✅ **Live Reports Badge**: Total active reports counter
- ✅ **Mapbox Geocoder**: Built-in search functionality
- ✅ **Manual Pin Placement**: Click to place pins for location selection
- ✅ **Advanced Filtering**: Filter by urgency, status, and text search
- ✅ **Marker Visibility**: Toggle to show/hide all markers

### Enhanced Map Setup

1. Follow the detailed guide in `ENHANCED_MAP_GUIDE.md`
2. Get your Mapbox access token
3. Configure environment variables
4. Test the enhanced map features

## 📝 Report Submission Form

The app includes a comprehensive report submission form at `/request`:

- ✅ **Form Fields**: Politician sponsors, project budget, urgency, contact, notes
- ✅ **GPS Location**: Automatic location capture using browser geolocation
- ✅ **Image Upload**: Firebase Storage integration with validation
- ✅ **Form Validation**: Real-time validation with error messages
- ✅ **Toast Notifications**: Success/error messages with auto-hide
- ✅ **Data Storage**: Reports saved to Firestore with default values

### Request Form Setup

1. Follow the detailed guide in `REQUEST_FORM_GUIDE.md`
2. Configure Firebase Storage for image uploads
3. Test the form submission process

## 🔐 Admin Dashboard

The app includes a comprehensive admin dashboard at `/admin`:

- ✅ **Role-based Access**: Admin-only access with role verification
- ✅ **Table View**: Complete table with ID, Place, Urgency, Politician, Budget, Status, Contact, CreatedAt
- ✅ **Tab Filters**: Pending, Active (Under Investigation), Resolved tabs
- ✅ **Status Updates**: One-click status updates for reports
- ✅ **Report Details**: Modal with image preview and map integration
- ✅ **CSV Export**: Export filtered reports as CSV with json2csv

### Admin Dashboard Setup

1. Follow the detailed guide in `ADMIN_DASHBOARD_GUIDE.md`
2. Ensure user has admin role in Firestore
3. Test admin functionality and CSV export

## 📧 Email Notifications

The app includes automatic email notifications for new corruption reports:

- ✅ **Cloud Functions**: Firebase Cloud Functions for serverless processing
- ✅ **SendGrid Integration**: Professional email delivery service
- ✅ **Admin Notifications**: Automatic emails to all admin users
- ✅ **Rich Email Content**: HTML emails with complete report details
- ✅ **Real-time Triggers**: Instant notifications on new report submission

### Email Notifications Setup

1. Follow the detailed guide in `CLOUD_FUNCTIONS_SETUP.md`
2. Configure SendGrid API key and sender email
3. Deploy Cloud Functions to Firebase
4. Test email notifications by submitting a new report

## 🚀 Production Deployment

The app is designed for production deployment with:

- ✅ **Frontend**: Vercel for static site hosting with CDN
- ✅ **Backend**: Firebase Functions for serverless processing
- ✅ **Database**: Firestore for real-time data storage
- ✅ **Email**: SendGrid for professional email delivery
- ✅ **Maps**: Mapbox for interactive mapping

### Production Deployment Setup

1. Follow the comprehensive guide in `DEPLOYMENT_GUIDE.md`
2. Configure all environment variables as documented in `ENVIRONMENT_VARIABLES.md`
3. Deploy frontend to Vercel and backend to Firebase Functions
4. Test the complete production setup

## 📱 Mobile & Responsive Design

The app features a clean, responsive design optimized for all devices:

- ✅ **Mobile-First Design**: Optimized for smartphones and tablets
- ✅ **Clean Light Theme**: Light grey & white color scheme for professional appearance
- ✅ **Responsive Navigation**: Mobile-friendly hamburger menu
- ✅ **Touch-Friendly Interface**: Large buttons and touch targets
- ✅ **Cross-Device Compatibility**: Works on all screen sizes

### Mobile Design Features

1. **Responsive Layout**: Adapts seamlessly from mobile to desktop
2. **Clean Theme**: Professional light grey & white color scheme
3. **Mobile Navigation**: Collapsible hamburger menu for mobile devices
4. **Touch Optimization**: Large, accessible touch targets
5. **Performance**: Fast loading and smooth interactions

## 🧪 Testing & Quality Assurance

The app includes comprehensive testing to ensure production readiness:

- ✅ **Responsive Testing**: Cross-device compatibility verification
- ✅ **Functionality Testing**: End-to-end workflow validation
- ✅ **Security Testing**: Authentication and data protection verification
- ✅ **Performance Testing**: Load times and responsiveness optimization
- ✅ **Accessibility Testing**: WCAG compliance and screen reader support

### Testing Setup

1. Follow the comprehensive guide in `TESTING_GUIDE.md`
2. Run all test suites to verify functionality
3. Perform cross-browser and cross-device testing
4. Validate security and performance requirements

## 🔮 Future Enhancements

- User authentication and authorization
- Corruption report submission forms
- Real-time notifications
- Data visualization dashboards
- Mobile app integration
- Advanced search and filtering

## 📄 License

MIT License - see LICENSE file for details.

---

**Ghost Projects PH** - Fighting corruption through transparency and real-time reporting.
