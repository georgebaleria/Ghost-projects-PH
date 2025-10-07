# Ghost Projects PH - Deployment Guide

This guide covers deploying the Ghost Projects PH application to production using Vercel (frontend) and Firebase Functions (backend).

## 🚀 Deployment Architecture

### **Frontend (Vercel)**
- **Platform**: Vercel for static site hosting
- **Build Tool**: Vite for fast builds
- **Framework**: React with TailwindCSS
- **Features**: Automatic deployments, CDN, SSL

### **Backend (Firebase Functions)**
- **Platform**: Firebase Cloud Functions
- **Runtime**: Node.js 18
- **Features**: Serverless, auto-scaling, email notifications

## 📋 Prerequisites

### **Required Accounts**
- [Vercel Account](https://vercel.com/) (free tier available)
- [Firebase Account](https://firebase.google.com/) (free tier available)
- [SendGrid Account](https://sendgrid.com/) (for email notifications)
- [Mapbox Account](https://mapbox.com/) (for maps)

### **Required Tools**
- Node.js 18+ installed
- Git installed
- Firebase CLI: `npm install -g firebase-tools`
- Vercel CLI: `npm install -g vercel`

## 🔧 Frontend Deployment (Vercel)

### **Step 1: Prepare Frontend for Deployment**

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login to Vercel:**
```bash
vercel login
```

3. **Navigate to frontend directory:**
```bash
cd frontend
```

### **Step 2: Configure Environment Variables**

Create a `.env.production` file in the frontend directory:
```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id

# Mapbox Configuration
VITE_MAPBOX_ACCESS_TOKEN=your_mapbox_access_token
```

### **Step 3: Deploy to Vercel**

#### **Option A: Vercel CLI (Recommended)**
```bash
# From the frontend directory
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (your account)
# - Link to existing project? No
# - Project name: ghost-projects-ph
# - Directory: ./
# - Override settings? No
```

#### **Option B: Vercel Dashboard**
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your Git repository
4. Set build settings:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### **Step 4: Configure Environment Variables in Vercel**

1. Go to your project in Vercel Dashboard
2. Navigate to Settings → Environment Variables
3. Add the following variables:

```
VITE_FIREBASE_API_KEY = your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN = your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID = your-project-id
VITE_FIREBASE_STORAGE_BUCKET = your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID = your_messaging_sender_id
VITE_FIREBASE_APP_ID = your_firebase_app_id
VITE_MAPBOX_ACCESS_TOKEN = your_mapbox_access_token
```

### **Step 5: Configure Custom Domain (Optional)**

1. Go to Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed
4. Enable SSL (automatic with Vercel)

## 🔧 Backend Deployment (Firebase Functions)

### **Step 1: Initialize Firebase Project**

1. **Login to Firebase:**
```bash
firebase login
```

2. **Initialize Firebase project:**
```bash
firebase init
# Select:
# - Functions: Configure a Cloud Functions directory
# - Firestore: Configure security rules and indexes
# - Hosting: Configure files for Firebase Hosting (optional)
```

3. **Select your Firebase project**

### **Step 2: Configure Firebase Functions**

1. **Install dependencies:**
```bash
cd functions
npm install
```

2. **Configure SendGrid:**
```bash
firebase functions:config:set sendgrid.key="your_sendgrid_api_key"
firebase functions:config:set sendgrid.from_email="noreply@yourdomain.com"
firebase functions:config:set app.base_url="https://your-vercel-app.vercel.app"
```

### **Step 3: Configure Firestore Security Rules**

Update `firestore.rules`:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read and write their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Reports can be read by authenticated users, written by authenticated users
    match /reports/{reportId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
  }
}
```

### **Step 4: Deploy Firebase Functions**

```bash
# Deploy all functions
firebase deploy --only functions

# Deploy specific function
firebase deploy --only functions:notifyAdminsOnNewReport

# Deploy Firestore rules
firebase deploy --only firestore:rules
```

### **Step 5: Test Cloud Functions**

1. **Check function logs:**
```bash
firebase functions:log
```

2. **Test email notifications:**
   - Submit a new report through the app
   - Verify admin users receive email notifications

## 🔐 Environment Variables Reference

### **Frontend Environment Variables (Vercel)**

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_FIREBASE_API_KEY` | Firebase API key | `AIzaSyC...` |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain | `project-id.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID | `ghost-projects-ph` |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket | `project-id.appspot.com` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID | `123456789` |
| `VITE_FIREBASE_APP_ID` | Firebase app ID | `1:123456789:web:abc123` |
| `VITE_MAPBOX_ACCESS_TOKEN` | Mapbox access token | `pk.eyJ1...` |

### **Backend Environment Variables (Firebase Functions)**

| Variable | Description | Example |
|----------|-------------|---------|
| `sendgrid.key` | SendGrid API key | `SG.abc123...` |
| `sendgrid.from_email` | Sender email address | `noreply@yourdomain.com` |
| `app.base_url` | Frontend application URL | `https://ghost-projects-ph.vercel.app` |

## 🚀 Deployment Commands

### **Frontend Deployment**
```bash
# Deploy to Vercel
cd frontend
vercel --prod

# Or deploy specific environment
vercel --prod --env production
```

### **Backend Deployment**
```bash
# Deploy all Firebase services
firebase deploy

# Deploy only functions
firebase deploy --only functions

# Deploy only Firestore rules
firebase deploy --only firestore:rules
```

## 🔍 Post-Deployment Verification

### **Frontend Verification**
1. **Check Vercel deployment:**
   - Visit your Vercel app URL
   - Verify all pages load correctly
   - Test authentication flow
   - Test map functionality
   - Test report submission

2. **Check environment variables:**
   - Verify Firebase connection
   - Test Mapbox integration
   - Check console for errors

### **Backend Verification**
1. **Check Firebase Functions:**
```bash
firebase functions:list
```

2. **Test email notifications:**
   - Submit a new report
   - Check admin email inbox
   - Verify email content

3. **Check Firestore:**
   - Verify data is being written
   - Check security rules
   - Test admin access

## 🐛 Troubleshooting

### **Common Frontend Issues**

1. **Build failures:**
   - Check environment variables
   - Verify all dependencies are installed
   - Check Vite configuration

2. **Runtime errors:**
   - Check browser console
   - Verify Firebase configuration
   - Check network requests

### **Common Backend Issues**

1. **Function deployment failures:**
   - Check Firebase CLI version
   - Verify project permissions
   - Check function code syntax

2. **Email not sending:**
   - Verify SendGrid API key
   - Check sender email verification
   - Review function logs

### **Debug Commands**
```bash
# Frontend debugging
vercel logs
vercel env ls

# Backend debugging
firebase functions:log
firebase functions:config:get
```

## 📊 Monitoring & Analytics

### **Vercel Analytics**
- **Performance**: Core Web Vitals
- **Usage**: Page views and user behavior
- **Errors**: Runtime error tracking

### **Firebase Monitoring**
- **Functions**: Execution time and errors
- **Firestore**: Database usage and performance
- **Authentication**: User sign-in analytics

## 🔄 Continuous Deployment

### **Automatic Deployments**
- **Frontend**: Vercel automatically deploys on Git push
- **Backend**: Firebase Functions deploy on `firebase deploy`

### **Manual Deployments**
```bash
# Frontend
vercel --prod

# Backend
firebase deploy --only functions
```

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Firebase Functions Documentation](https://firebase.google.com/docs/functions)
- [SendGrid Documentation](https://docs.sendgrid.com/)
- [Mapbox Documentation](https://docs.mapbox.com/)

---

**Note**: This deployment setup provides a scalable, production-ready architecture for the Ghost Projects PH application with automatic deployments and monitoring!
