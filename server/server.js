
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const studentRoutes = require('./routes/studentRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB successfully!');
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error.message);
  });

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'EduTrack backend is running!'
  });
});

// Student API routes
app.use('/api/students', studentRoutes);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`EduTrack server running on http://localhost:${PORT}`);
});
