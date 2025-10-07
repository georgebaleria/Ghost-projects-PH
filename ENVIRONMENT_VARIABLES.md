# Environment Variables Guide

This guide covers all environment variables required for deploying Ghost Projects PH.

## 🔧 Frontend Environment Variables (Vercel)

### **Firebase Configuration**
These variables are required for Firebase integration in the frontend.

| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| `VITE_FIREBASE_API_KEY` | Firebase API key from Firebase Console | `AIzaSyC...` | ✅ |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain | `project-id.firebaseapp.com` | ✅ |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID | `ghost-projects-ph` | ✅ |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket | `project-id.appspot.com` | ✅ |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID | `123456789` | ✅ |
| `VITE_FIREBASE_APP_ID` | Firebase app ID | `1:123456789:web:abc123` | ✅ |

### **Mapbox Configuration**
Required for interactive maps.

| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| `VITE_MAPBOX_ACCESS_TOKEN` | Mapbox access token | `pk.eyJ1...` | ✅ |

### **How to Get Firebase Configuration**

1. **Go to Firebase Console:**
   - Visit [Firebase Console](https://console.firebase.google.com/)
   - Select your project

2. **Get Web App Configuration:**
   - Go to Project Settings → General
   - Scroll down to "Your apps"
   - Click on the web app icon (</>) or "Add app"
   - Copy the configuration object

3. **Extract Variables:**
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyC...",           // → VITE_FIREBASE_API_KEY
     authDomain: "project.firebaseapp.com",  // → VITE_FIREBASE_AUTH_DOMAIN
     projectId: "ghost-projects-ph",         // → VITE_FIREBASE_PROJECT_ID
     storageBucket: "project.appspot.com",   // → VITE_FIREBASE_STORAGE_BUCKET
     messagingSenderId: "123456789",         // → VITE_FIREBASE_MESSAGING_SENDER_ID
     appId: "1:123456789:web:abc123"          // → VITE_FIREBASE_APP_ID
   };
   ```

### **How to Get Mapbox Access Token**

1. **Sign up for Mapbox:**
   - Visit [Mapbox](https://mapbox.com/)
   - Create a free account

2. **Get Access Token:**
   - Go to Account → Access tokens
   - Copy the default public token
   - Or create a new token with appropriate scopes

## 🔧 Backend Environment Variables (Firebase Functions)

### **SendGrid Configuration**
Required for email notifications.

| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| `sendgrid.key` | SendGrid API key | `SG.abc123...` | ✅ |
| `sendgrid.from_email` | Sender email address | `noreply@yourdomain.com` | ✅ |

### **App Configuration**
Required for proper email links.

| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| `app.base_url` | Frontend application URL | `https://ghost-projects-ph.vercel.app` | ✅ |

### **How to Get SendGrid API Key**

1. **Sign up for SendGrid:**
   - Visit [SendGrid](https://sendgrid.com/)
   - Create a free account

2. **Get API Key:**
   - Go to Settings → API Keys
   - Click "Create API Key"
   - Choose "Full Access" or "Restricted Access"
   - Copy the generated API key

3. **Verify Sender Email:**
   - Go to Settings → Sender Authentication
   - Verify a single sender email
   - Or set up domain authentication

## 📋 Environment Setup by Platform

### **Vercel (Frontend)**

#### **Method 1: Vercel Dashboard**
1. Go to your project in Vercel Dashboard
2. Navigate to Settings → Environment Variables
3. Add each variable with its value
4. Set environment to "Production"

#### **Method 2: Vercel CLI**
```bash
# Set individual variables
vercel env add VITE_FIREBASE_API_KEY
vercel env add VITE_FIREBASE_AUTH_DOMAIN
# ... repeat for all variables

# Or use .env file
vercel env pull .env.local
# Edit .env.local with your values
vercel env push .env.local
```

### **Firebase Functions (Backend)**

#### **Method 1: Firebase CLI**
```bash
# Set SendGrid configuration
firebase functions:config:set sendgrid.key="SG.your_api_key_here"
firebase functions:config:set sendgrid.from_email="noreply@yourdomain.com"
firebase functions:config:set app.base_url="https://your-app.vercel.app"

# Verify configuration
firebase functions:config:get
```

#### **Method 2: Environment File**
Create `functions/.env`:
```env
SENDGRID_API_KEY=SG.your_api_key_here
SENDGRID_FROM_EMAIL=noreply@yourdomain.com
APP_BASE_URL=https://your-app.vercel.app
```

## 🔐 Security Best Practices

### **API Key Security**
- **Never commit API keys to Git**
- **Use environment variables for all secrets**
- **Rotate keys regularly**
- **Use least privilege principle**

### **Firebase Security**
- **Configure Firestore security rules**
- **Use Firebase Authentication**
- **Enable App Check for production**

### **SendGrid Security**
- **Use restricted API keys when possible**
- **Verify sender domains**
- **Monitor email sending activity**
- **Set up webhook notifications**

## 🧪 Testing Environment Variables

### **Frontend Testing**
```bash
# Check if variables are loaded
console.log(import.meta.env.VITE_FIREBASE_API_KEY);

# Test Firebase connection
import { initializeApp } from 'firebase/app';
const app = initializeApp(firebaseConfig);
```

### **Backend Testing**
```bash
# Check Firebase Functions config
firebase functions:config:get

# Test function locally
firebase emulators:start --only functions
```

## 🐛 Troubleshooting

### **Common Issues**

1. **Variables not loading:**
   - Check variable names (must start with `VITE_` for frontend)
   - Verify environment is set correctly
   - Check for typos in variable names

2. **Firebase connection issues:**
   - Verify all Firebase config variables
   - Check Firebase project settings
   - Ensure Firebase services are enabled

3. **SendGrid not working:**
   - Verify API key is correct
   - Check sender email is verified
   - Review SendGrid account status

4. **Mapbox not loading:**
   - Verify access token is correct
   - Check token permissions
   - Ensure token is not expired

### **Debug Commands**
```bash
# Frontend debugging
vercel env ls
vercel logs

# Backend debugging
firebase functions:config:get
firebase functions:log
```

## 📚 Additional Resources

- [Vercel Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)
- [Firebase Functions Configuration](https://firebase.google.com/docs/functions/config-env)
- [SendGrid API Documentation](https://docs.sendgrid.com/api-reference)
- [Mapbox API Documentation](https://docs.mapbox.com/api/)

---

**Note**: Keep your environment variables secure and never commit them to version control!
