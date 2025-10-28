const express = require('express');
const Component = require('../models/ComponentModel');

const router = express.Router();

// Default component data
const defaultComponents = {
  header: {
    title: 'Welcome to Dashboard',
    imageUrl: ''
  },
  navbar: {
    links: [
      { label: 'Home', url: '/' },
      { label: 'About', url: '/about' },
      { label: 'Contact', url: '/contact' }
    ]
  },
  footer: {
    email: 'contact@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main St, City, State 12345'
  }
};

// In-memory storage fallback
let inMemoryData = { ...defaultComponents };

// GET /api/components
router.get('/', async (req, res) => {
  try {
    if (process.env.MONGO_URL) {
      // Use MongoDB
      let component = await Component.findOne();
      if (!component) {
        component = new Component(defaultComponents);
        await component.save();
      }
      res.json(component);
    } else {
      // Use in-memory storage
      res.json(inMemoryData);
    }
  } catch (error) {
    console.error('Error fetching components:', error);
    res.status(500).json({ error: 'Failed to fetch components' });
  }
});

// GET /api/users - Additional endpoint for testing
router.get('/users', async (req, res) => {
  try {
    const users = [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
      { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
    ];
    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// POST /api/components
router.post('/', async (req, res) => {
  try {
    const componentData = req.body;
    
    if (process.env.MONGO_URL) {
      // Use MongoDB
      let component = await Component.findOne();
      if (component) {
        Object.assign(component, componentData);
        await component.save();
      } else {
        component = new Component(componentData);
        await component.save();
      }
      res.json(component);
    } else {
      // Use in-memory storage
      inMemoryData = { ...inMemoryData, ...componentData };
      res.json(inMemoryData);
    }
  } catch (error) {
    console.error('Error saving components:', error);
    res.status(500).json({ error: 'Failed to save components' });
  }
});

module.exports = router;

