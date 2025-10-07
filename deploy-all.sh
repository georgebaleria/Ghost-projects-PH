#!/bin/bash

# Deploy Ghost Projects PH - Complete Deployment
# This script deploys both frontend (Vercel) and backend (Firebase Functions)

echo "🚀 Deploying Ghost Projects PH to Production..."
echo ""

# Check if required tools are installed
echo "🔍 Checking prerequisites..."

# Check Vercel CLI
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found. Please install it first:"
    echo "npm install -g vercel"
    exit 1
fi

# Check Firebase CLI
if ! command -v firebase &> /dev/null; then
    echo "❌ Firebase CLI not found. Please install it first:"
    echo "npm install -g firebase-tools"
    exit 1
fi

echo "✅ All prerequisites found"
echo ""

# Deploy Frontend
echo "🌐 Deploying Frontend to Vercel..."
echo "=================================="
cd frontend

# Check if .env.production exists
if [ ! -f ".env.production" ]; then
    echo "⚠️  .env.production not found. Creating template..."
    cat > .env.production << EOF
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id

# Mapbox Configuration
VITE_MAPBOX_ACCESS_TOKEN=your_mapbox_access_token
EOF
    echo "📝 Please update .env.production with your actual values"
    echo "   Then run this script again"
    exit 1
fi

# Install dependencies and build
echo "📦 Installing dependencies..."
npm install

echo "🔨 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Frontend build failed. Please check the error messages above."
    exit 1
fi

# Deploy to Vercel
echo "🚀 Deploying to Vercel..."
vercel --prod

if [ $? -ne 0 ]; then
    echo "❌ Frontend deployment failed. Please check the error messages above."
    exit 1
fi

echo "✅ Frontend deployed successfully!"
echo ""

# Deploy Backend
echo "🔧 Deploying Backend to Firebase Functions..."
echo "============================================="
cd ../functions

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check SendGrid configuration
echo "🔑 Checking SendGrid configuration..."
if ! firebase functions:config:get sendgrid.key &> /dev/null; then
    echo "⚠️  SendGrid API key not configured. Please run:"
    echo "firebase functions:config:set sendgrid.key=\"your_sendgrid_api_key_here\""
    echo "firebase functions:config:set sendgrid.from_email=\"noreply@yourdomain.com\""
    echo "firebase functions:config:set app.base_url=\"https://your-vercel-app.vercel.app\""
    echo ""
    echo "Or set environment variables in functions/.env"
    exit 1
fi

# Deploy Firestore rules
echo "📋 Deploying Firestore rules..."
firebase deploy --only firestore:rules

# Deploy functions
echo "🚀 Deploying Cloud Functions..."
firebase deploy --only functions

if [ $? -ne 0 ]; then
    echo "❌ Backend deployment failed. Please check the error messages above."
    exit 1
fi

echo "✅ Backend deployed successfully!"
echo ""

# Final success message
echo "🎉 Deployment Complete!"
echo "========================"
echo ""
echo "✅ Frontend deployed to Vercel"
echo "✅ Backend deployed to Firebase Functions"
echo "✅ Email notifications are active"
echo ""
echo "🔧 Next steps:"
echo "   1. Configure environment variables in Vercel dashboard"
echo "   2. Test the deployed application"
echo "   3. Submit a test report to verify email notifications"
echo ""
echo "📊 Monitoring:"
echo "   - Vercel: Check your Vercel dashboard"
echo "   - Firebase: firebase functions:log"
echo ""
echo "🌐 Your app is now live!"
