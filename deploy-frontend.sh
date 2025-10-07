#!/bin/bash

# Deploy Frontend to Vercel
# This script deploys the React frontend to Vercel

echo "🚀 Deploying Frontend to Vercel..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found. Please install it first:"
    echo "npm install -g vercel"
    exit 1
fi

# Check if user is logged in
if ! vercel whoami &> /dev/null; then
    echo "❌ Not logged in to Vercel. Please run:"
    echo "vercel login"
    exit 1
fi

# Navigate to frontend directory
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

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the project
echo "🔨 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please check the error messages above."
    exit 1
fi

# Deploy to Vercel
echo "🚀 Deploying to Vercel..."
vercel --prod

if [ $? -eq 0 ]; then
    echo "✅ Frontend deployed successfully to Vercel!"
    echo ""
    echo "🌐 Your app is now live!"
    echo "   Check your Vercel dashboard for the URL"
    echo ""
    echo "🔧 Next steps:"
    echo "   1. Configure environment variables in Vercel dashboard"
    echo "   2. Set up custom domain (optional)"
    echo "   3. Test the deployed application"
else
    echo "❌ Deployment failed. Check the error messages above."
    exit 1
fi
