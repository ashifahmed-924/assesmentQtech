import axios from 'axios';

// API base URL from environment variables
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to: ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`Response from ${response.config.url}:`, response.status);
    return response;
  },
  (error) => {
    console.error('Response error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// API service functions
export const apiService = {
  // Components API
  async getComponents() {
    try {
      const response = await api.get('/api/components');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch components:', error);
      throw error;
    }
  },

  async saveComponents(components) {
    try {
      const response = await api.post('/api/components', components);
      return response.data;
    } catch (error) {
      console.error('Failed to save components:', error);
      throw error;
    }
  },

  // Users API (for testing)
  async getUsers() {
    try {
      const response = await api.get('/api/users');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch users:', error);
      throw error;
    }
  },

  // Health check
  async healthCheck() {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      console.error('Health check failed:', error);
      throw error;
    }
  }
};

// Utility function for direct fetch calls (as requested)
export const fetchUsers = async () => {
  try {
    const response = await fetch(`${API_BASE}/api/users`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log('Users data:', data);
    return data;
  } catch (error) {
    console.error('Fetch users error:', error);
    throw error;
  }
};

// Utility function for components
export const fetchComponents = async () => {
  try {
    const response = await fetch(`${API_BASE}/api/components`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log('Components data:', data);
    return data;
  } catch (error) {
    console.error('Fetch components error:', error);
    throw error;
  }
};

export default apiService;
