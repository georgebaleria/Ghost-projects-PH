# Firebase Integration Setup Guide

This guide will help you set up Firebase for the Ghost Projects PH application.

## 🔥 Firebase Project Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: `ghost-projects-ph`
4. Enable Google Analytics (optional)
5. Click "Create project"

### 2. Enable Firebase Services

#### Firestore Database
1. In Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location (choose closest to Philippines)
5. Click "Done"

#### Authentication
1. Go to "Authentication" → "Sign-in method"
2. Enable "Email/Password" provider
3. Optionally enable "Google" provider

#### Storage
1. Go to "Storage"
2. Click "Get started"
3. Choose "Start in test mode"
4. Select same location as Firestore

## 🔧 Backend Configuration

### 1. Generate Service Account Key

1. Go to Firebase Console → Project Settings → Service Accounts
2. Click "Generate new private key"
3. Download the JSON file
4. Rename it to `serviceAccountKey.json`
5. Place it in the `backend/` directory

### 2. Environment Variables

Copy `backend/env.example` to `backend/.env` and fill in your Firebase credentials:

```bash
cp backend/env.example backend/.env
```

Update the following values in `backend/.env`:

```env
# Firebase Configuration
FIREBASE_PROJECT_ID=your-actual-project-id
FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
FIREBASE_PRIVATE_KEY_ID=your-private-key-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nyour-actual-private-key\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project-id.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=your-client-id
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
FIREBASE_AUTH_PROVIDER_X509_CERT_URL=https://www.googleapis.com/oauth2/v1/certs
FIREBASE_CLIENT_X509_CERT_URL=https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-xxxxx%40your-project-id.iam.gserviceaccount.com

# Frontend Firebase Config
FIREBASE_API_KEY=your-api-key
FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
FIREBASE_DATABASE_URL=https://your-project-id-default-rtdb.firebaseio.com
FIREBASE_MESSAGING_SENDER_ID=your-sender-id
FIREBASE_APP_ID=your-app-id
```

## 🎨 Frontend Configuration

### 1. Get Firebase Config

1. Go to Firebase Console → Project Settings → General
2. Scroll down to "Your apps" section
3. Click "Web app" icon (</>) to add a web app
4. Register app with name: "Ghost Projects PH Frontend"
5. Copy the Firebase config object

### 2. Environment Variables

Copy `frontend/env.example` to `frontend/.env`:

```bash
cp frontend/env.example frontend/.env
```

Update `frontend/.env` with your Firebase config:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

## 🚀 Testing Firebase Integration

### 1. Install Dependencies

```bash
# Install all dependencies
npm run install-all

# Or install separately
cd backend && npm install
cd ../frontend && npm install
```

### 2. Start the Application

```bash
# Start both frontend and backend
npm run dev
```

### 3. Test Firebase Connection

1. Open `http://localhost:5173`
2. Scroll down to the "Firebase Firestore Test" section
3. Click "Test Frontend Firestore" to test direct Firebase connection
4. Click "Test Backend Firestore" to test backend API endpoints

### 4. Backend API Endpoints

Test these endpoints directly:

```bash
# Test Firestore write
curl -X POST http://localhost:5000/api/firestore/test

# Test Firestore read
curl http://localhost:5000/api/firestore/test

# Test Firebase Auth
curl http://localhost:5000/api/firebase/auth/test

# Test Firebase Storage
curl http://localhost:5000/api/firebase/storage/test
```

## 🔒 Security Rules

### Firestore Security Rules

Update your Firestore rules in Firebase Console:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write for test collection (development only)
    match /test/{document} {
      allow read, write: if true;
    }
    
    // Corruption reports - authenticated users only
    match /corruption_reports/{document} {
      allow read: if true; // Public read for transparency
      allow write: if request.auth != null; // Authenticated write
    }
    
    // User profiles
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Storage Security Rules

Update your Storage rules:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /corruption_reports/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    match /user_uploads/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 🐛 Troubleshooting

### Common Issues

1. **"Firebase not initialized" error**
   - Check if service account key is in correct location
   - Verify environment variables are set correctly

2. **"Permission denied" error**
   - Check Firestore security rules
   - Ensure user is authenticated for protected operations

3. **"Network error" in frontend**
   - Check if backend is running on port 5000
   - Verify CORS settings in backend

4. **Environment variables not loading**
   - Restart the development server
   - Check if .env files are in correct locations

### Debug Mode

Enable debug logging in backend:

```javascript
// In backend/server.js, add this at the top
process.env.DEBUG = 'firebase:*';
```

## 📚 Next Steps

1. **Authentication Flow**: Implement user registration and login
2. **Report Submission**: Create forms for corruption reports
3. **Real-time Updates**: Use Firestore listeners for live updates
4. **File Uploads**: Implement image/document uploads to Storage
5. **Data Visualization**: Create dashboards with Firestore data

## 🔗 Useful Links

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Auth Documentation](https://firebase.google.com/docs/auth)
- [Firebase Storage Documentation](https://firebase.google.com/docs/storage)

---

**Note**: Remember to never commit your `.env` files or `serviceAccountKey.json` to version control!
