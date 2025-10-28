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
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Connect to MongoDB if URL is provided
if (process.env.MONGO_URL) {
  console.log('Attempting to connect to MongoDB...');
  mongoose.connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('Successfully connected to MongoDB');
  })
  .catch((error) => {
    console.error('MongoDB connection failed:');
    console.error('Error details:', error.message);
    console.error('');
    console.error('Troubleshooting steps:');
    console.error('1. Make sure MongoDB is installed and running');
    console.error('2. Check if the MONGO_URL in .env is correct');
    console.error('3. For local MongoDB: mongod should be running');
    console.error('4. For MongoDB Atlas: check your connection string');
    console.error('');
    console.error('Current MONGO_URL:', process.env.MONGO_URL);
    console.error('');
    console.error('Server will continue with in-memory storage (data will not persist)');
    console.error('   To fix this, resolve the MongoDB connection issue and restart the server.');
  });
} else {
  console.log('No MongoDB URL provided in .env file');
  console.log('   Using in-memory storage (data will not persist between restarts)');
  console.log('   To enable MongoDB, add MONGO_URL to your .env file');
}

// Routes
app.use('/api/components', componentsRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  const mongoStatus = mongoose.connection.readyState;
  let mongoMessage = '';
  
  switch(mongoStatus) {
    case 0:
      mongoMessage = 'Disconnected';
      break;
    case 1:
      mongoMessage = 'Connected';
      break;
    case 2:
      mongoMessage = 'Connecting';
      break;
    case 3:
      mongoMessage = 'Disconnecting';
      break;
    default:
      mongoMessage = 'Unknown';
  }

  res.json({ 
    status: 'OK', 
    message: 'Server is running',
    mongodb: {
      status: mongoMessage,
      connected: mongoStatus === 1,
      url: process.env.MONGO_URL ? 'Configured' : 'Not configured'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api/components`);
});

