const express = require('express');
const mongoose = require('mongoose');
const Component = require('../models/ComponentModel');

const router = express.Router();

const DEFAULT_COMPONENTS = {
  header: { title: 'Welcome to Dashboard', imageUrl: '' },
  navbar: { links: [{ label: 'Home', url: '/' }, { label: 'About', url: '/about' }, { label: 'Contact', url: '/contact' }] },
  footer: { email: 'contact@example.com', phone: '+1 (555) 123-4567', address: '123 Main St, City, State 12345' },
};

let inMemoryStore = { ...DEFAULT_COMPONENTS }; // in-memory fallback

const isDbConnected = () => mongoose.connection && mongoose.connection.readyState === 1; // check db connection

// get all components
router.get('/', async (req, res) => {
  try {
    if (isDbConnected()) {
      let component = await Component.findOne().lean();
      if (!component) component = await Component.create(DEFAULT_COMPONENTS);
      return res.json(component);
    }
    res.json(inMemoryStore);
  } catch (err) {
    console.error('GET /api/components error:', err);
    res.status(500).json({ error: 'Failed to fetch components' });
  }
});

// save or update components
router.post('/', async (req, res) => {
  try {
    const data = req.body;
    if (!data || typeof data !== 'object') return res.status(400).json({ error: 'Invalid component data' });

    if (isDbConnected()) {
      let component = await Component.findOne();
      if (component) {
        Object.assign(component, data);
        await component.save();
      } else {
        component = await Component.create(data);
      }
      return res.json(component);
    }

    inMemoryStore = { ...inMemoryStore, ...data };
    res.json(inMemoryStore);
  } catch (err) {
    console.error('POST /api/components error:', err);
    res.status(500).json({ error: 'Failed to save components' });
  }
});

// test users endpoint
router.get('/test-users', (req, res) => {
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com' },
  ];
  res.json(users);
});

module.exports = router;
