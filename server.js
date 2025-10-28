const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ANUPAMA')
  .then(() => console.log('✅ MongoDB connected successfully to ANUPAMA database'))
  .catch(err => console.log('❌ MongoDB connection error:', err));

// Import routes
const bookRoutes = require('./routes/books');
app.use('/api/books', bookRoutes);

// Basic route
app.get('/', (req, res) => {
  res.json({ message: '✅ Book Inventory API is running!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port: ${PORT}`);
});