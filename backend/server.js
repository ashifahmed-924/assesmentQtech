require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const componentsRouter = require('./routes/components');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Connect to MongoDB if MONGO_URL is provided
async function connectMongo() {
  const mongoUrl = process.env.MONGO_URL;
  if (!mongoUrl) {
    console.warn('MONGO_URL not provided — running without DB persistence.');
    return;
  }

  try {
    await mongoose.connect(mongoUrl, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    console.warn('Continuing without DB persistence. Fix .env MONGO_URL and restart to enable it.');
  }
}

// Routes
app.use('/api/components', componentsRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  const state = mongoose.connection.readyState; // 0: disconnected, 1: connected, 2: connecting, 3: disconnecting
  const states = ['Disconnected', 'Connected', 'Connecting', 'Disconnecting'];
  
  res.json({
    status: 'OK',
    message: 'Server is running',
    mongodb: {
      status: states[state] || 'Unknown',
      connected: state === 1,
      configured: Boolean(process.env.MONGO_URL)
    }
  });
});

// Start server after attempting DB connection
connectMongo().finally(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/api/components`);
  });
});
