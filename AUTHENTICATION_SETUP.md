# Firebase Authentication Setup Guide

This guide will help you set up Firebase Authentication for the Ghost Projects PH application.

## 🔐 Authentication Features Implemented

### ✅ **Authentication Methods**
- **Google Sign-In**: One-click authentication with Google accounts
- **Email/Password**: Traditional email and password authentication
- **User Registration**: New user sign-up with email verification

### ✅ **User Management**
- **User Data Storage**: User information stored in Firestore `/users/{uid}`
- **Role-Based Access**: Two roles - "user" and "admin"
- **User Profiles**: Name, email, role, creation date, last login

### ✅ **Route Protection**
- **Protected Routes**: Authentication required for certain pages
- **Role-Based Routing**: Different access levels for users and admins
- **Automatic Redirects**: Users redirected based on their role after login

## 🚀 Quick Start

### 1. Enable Authentication in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Navigate to "Authentication" → "Sign-in method"
4. Enable the following providers:

#### Email/Password Authentication
1. Click on "Email/Password"
2. Toggle "Enable" to ON
3. Click "Save"

#### Google Authentication
1. Click on "Google"
2. Toggle "Enable" to ON
3. Add your project's support email
4. Click "Save"

### 2. Configure Authentication Settings

1. Go to "Authentication" → "Settings" → "Authorized domains"
2. Add your development domain: `localhost`
3. Add your production domain when ready

### 3. Set Up User Roles

#### Create Admin Users
1. Go to "Authentication" → "Users"
2. Add a test user or use an existing one
3. Note the user's UID

#### Set Admin Role in Firestore
1. Go to "Firestore Database"
2. Navigate to `users/{user-uid}`
3. Add or update the document with:
```json
{
  "uid": "user-uid",
  "email": "admin@example.com",
  "name": "Admin User",
  "role": "admin",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "lastLoginAt": "2024-01-01T00:00:00.000Z",
  "isActive": true
}
```

## 🎯 User Flow

### **New User Registration**
1. User visits `/signin`
2. Clicks "Sign up" or uses Google Sign-In
3. System creates user document in Firestore with role "user"
4. User is redirected to `/map`

### **Existing User Login**
1. User visits `/signin`
2. Enters credentials or uses Google Sign-In
3. System fetches user data from Firestore
4. User is redirected based on role:
   - **User** → `/map`
   - **Admin** → `/admin`

### **Route Protection**
- **Public Routes**: `/`, `/signin`
- **Protected Routes**: `/map` (requires authentication)
- **Admin Routes**: `/admin` (requires admin role)

## 🔧 Testing Authentication

### 1. Test User Registration
```bash
# Start the application
npm run dev

# Navigate to http://localhost:5173
# Click "Sign In" → "Sign up"
# Create a new account with email/password
# Or use Google Sign-In
```

### 2. Test Role-Based Routing
```bash
# After login, check the redirect:
# Regular user → /map
# Admin user → /admin
```

### 3. Test Route Protection
```bash
# Try accessing protected routes without authentication:
# http://localhost:5173/map (should redirect to /signin)
# http://localhost:5173/admin (should redirect to /signin)
```

## 🛠️ Authentication Components

### **AuthContext** (`src/contexts/AuthContext.jsx`)
- Manages authentication state
- Provides authentication methods
- Handles user data fetching
- Manages role-based permissions

### **SignIn Component** (`src/components/Auth/SignIn.jsx`)
- Email/Password authentication form
- Google Sign-In button
- Toggle between sign-in and sign-up
- Error handling and validation

### **UserMenu Component** (`src/components/Auth/UserMenu.jsx`)
- User profile dropdown
- Sign out functionality
- Role display
- User information display

### **ProtectedRoute Component** (`src/components/Auth/ProtectedRoute.jsx`)
- Route protection logic
- Role-based access control
- Loading states
- Access denied handling

## 📱 Pages and Routing

### **Home Page** (`/`)
- Public access
- Shows different content for authenticated users
- Call-to-action buttons based on authentication status

### **Sign In Page** (`/signin`)
- Authentication form
- Redirects authenticated users to appropriate page
- Google Sign-In integration

### **Map Page** (`/map`)
- Protected route (requires authentication)
- User dashboard
- Corruption reporting interface
- Real-time data display

### **Admin Page** (`/admin`)
- Admin-only route (requires admin role)
- User management
- Report moderation
- System analytics

## 🔒 Security Features

### **Firestore Security Rules**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // User documents - users can only access their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Admin can read all user documents
    match /users/{userId} {
      allow read: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

### **Authentication State Management**
- Automatic token refresh
- Secure session handling
- Role-based access control
- Protected API endpoints

## 🐛 Troubleshooting

### **Common Issues**

1. **"Firebase not initialized" error**
   - Check Firebase configuration in `src/firebase/config.js`
   - Verify environment variables are set

2. **"Permission denied" error**
   - Check Firestore security rules
   - Verify user authentication status

3. **Google Sign-In not working**
   - Verify Google provider is enabled in Firebase Console
   - Check authorized domains configuration

4. **Role-based routing not working**
   - Check user document in Firestore
   - Verify role field is set correctly

### **Debug Authentication**
```javascript
// Add to any component to debug authentication
const { currentUser, userData, loading } = useAuth()
console.log('Current User:', currentUser)
console.log('User Data:', userData)
console.log('Loading:', loading)
```

## 📚 Next Steps

1. **Email Verification**: Add email verification for new users
2. **Password Reset**: Implement password reset functionality
3. **User Profiles**: Add user profile editing
4. **Two-Factor Authentication**: Add 2FA for enhanced security
5. **Social Login**: Add more social login providers
6. **User Management**: Admin interface for user management

## 🔗 Useful Links

- [Firebase Auth Documentation](https://firebase.google.com/docs/auth)
- [Firebase Auth Web SDK](https://firebase.google.com/docs/auth/web/start)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)

---

**Note**: Remember to configure your Firebase project settings and test authentication thoroughly before deploying to production!
