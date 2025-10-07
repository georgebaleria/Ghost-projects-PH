const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

// Firebase Admin SDK
const { db, auth, bucket } = require('./firebase');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Ghost Projects PH Backend API is running!',
    status: 'success',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Firebase Firestore Test Endpoints
app.post('/api/firestore/test', async (req, res) => {
  try {
    const testData = {
      message: 'Hello from Ghost Projects PH!',
      timestamp: new Date(),
      platform: 'Backend API',
      status: 'success'
    };

    // Write to Firestore
    const docRef = await db.collection('test').add(testData);
    
    res.json({
      success: true,
      message: 'Data written to Firestore successfully',
      documentId: docRef.id,
      data: testData
    });
  } catch (error) {
    console.error('Firestore write error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to write to Firestore',
      error: error.message
    });
  }
});

app.get('/api/firestore/test', async (req, res) => {
  try {
    // Read from Firestore
    const snapshot = await db.collection('test').orderBy('timestamp', 'desc').limit(5).get();
    const documents = [];
    
    snapshot.forEach(doc => {
      documents.push({
        id: doc.id,
        ...doc.data()
      });
    });

    res.json({
      success: true,
      message: 'Data read from Firestore successfully',
      count: documents.length,
      documents
    });
  } catch (error) {
    console.error('Firestore read error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to read from Firestore',
      error: error.message
    });
  }
});

// Firebase Auth Test Endpoint
app.get('/api/firebase/auth/test', async (req, res) => {
  try {
    // Test Firebase Auth connection
    const listUsersResult = await auth.listUsers(1);
    
    res.json({
      success: true,
      message: 'Firebase Auth connection successful',
      userCount: listUsersResult.users.length,
      authConnected: true
    });
  } catch (error) {
    console.error('Firebase Auth error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to connect to Firebase Auth',
      error: error.message
    });
  }
});

// Firebase Storage Test Endpoint
app.get('/api/firebase/storage/test', async (req, res) => {
  try {
    // Test Firebase Storage connection
    const [files] = await bucket.getFiles({ maxResults: 1 });
    
    res.json({
      success: true,
      message: 'Firebase Storage connection successful',
      bucketName: bucket.name,
      storageConnected: true
    });
  } catch (error) {
    console.error('Firebase Storage error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to connect to Firebase Storage',
      error: error.message
    });
  }
});

// Socket.io for real-time updates
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
  
  // Broadcast corruption reports in real-time
  socket.on('new-corruption-report', (data) => {
    io.emit('corruption-report-update', data);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Ghost Projects PH Backend running on port ${PORT}`);
  console.log(`📡 Socket.io server ready for real-time updates`);
});
