const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static(path.join(__dirname, '../frontend')));

// MongoDB Connection
const MONGODB_URI = 'mongodb://localhost:27017/ecoscan';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err.message));

// Activity Schema
const activitySchema = new mongoose.Schema({
  type: String,
  details: Object,
  page: String,
  element: String,
  timestamp: { type: Date, default: Date.now },
  userAgent: String,
  ip: String
});

// History Schema
const historySchema = new mongoose.Schema({
  action: String,
  data: Object,
  timestamp: { type: Date, default: Date.now }
});

// Create Models
const Activity = mongoose.model('Activity', activitySchema);
const History = mongoose.model('History', historySchema);

// API Routes
app.get('/api/status', (req, res) => {
  res.json({ 
    status: 'Server is running', 
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
    timestamp: new Date().toISOString()
  });
});

// Add new history item - SIMPLIFIED
app.post('/api/history', async (req, res) => {
  try {
    console.log('Received body:', req.body);
    
    const { action, data } = req.body;
    
    if (!action || !data) {
      return res.status(400).json({
        success: false,
        error: 'Action and data are required'
      });
    }
    
    const newHistory = new History({ action, data });
    await newHistory.save();
    
    res.json({
      success: true,
      message: 'History saved',
      data: newHistory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get all history
app.get('/api/history', async (req, res) => {
  try {
    const history = await History.find().sort({ timestamp: -1 });
    res.json({
      success: true,
      data: history
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Start server - FIXED PORT DECLARATION
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log('✅ Server started successfully');
});
