#!/bin/bash

# Deploy Backend to Firebase Functions
# This script deploys the Cloud Functions to Firebase

echo "🚀 Deploying Backend to Firebase Functions..."

# Check if Firebase CLI is installed
if ! command -v firebase &> /dev/null; then
    echo "❌ Firebase CLI not found. Please install it first:"
    echo "npm install -g firebase-tools"
    exit 1
fi

# Check if user is logged in
if ! firebase projects:list &> /dev/null; then
    echo "❌ Not logged in to Firebase. Please run:"
    echo "firebase login"
    exit 1
fi

# Check if firebase.json exists
if [ ! -f "firebase.json" ]; then
    echo "❌ firebase.json not found. Please run from project root."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
cd functions
npm install

# Check if SendGrid API key is configured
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

if [ $? -eq 0 ]; then
    echo "✅ Backend deployed successfully to Firebase Functions!"
    echo ""
    echo "📧 Email notifications are now active!"
    echo "   - New reports will trigger email notifications to all admins"
    echo "   - Check Firebase Functions logs for monitoring"
    echo ""
    echo "🔍 To monitor function execution:"
    echo "   firebase functions:log"
    echo ""
    echo "🧪 To test the function:"
    echo "   1. Submit a new report through the app"
    echo "   2. Check that admin users receive email notifications"
else
    echo "❌ Deployment failed. Check the error messages above."
    exit 1
fi
