import React, { useState, useEffect } from 'react';
import { apiService, fetchUsers } from '../services/apiService';

const ApiDemo = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [apiStatus, setApiStatus] = useState('unknown');

  // Check API health on mount
  useEffect(() => {
    const checkApiHealth = async () => {
      try {
        const health = await apiService.healthCheck();
        setApiStatus('connected');
        console.log('API Health:', health);

        if (health.mongodb) {
          console.log(
            health.mongodb.connected
              ? 'MongoDB is connected'
              : `MongoDB is not connected: ${health.mongodb.status}`
          );
        }
      } catch (err) {
        setApiStatus('disconnected');
        console.error('API Health check failed:', err);
      }
    };

    checkApiHealth();
  }, []);

  // Fetch users using apiService
  const fetchUsersWithService = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiService.getUsers();
      setUsers(data);
      console.log('Users fetched with service:', data);
    } catch (err) {
      setError('Failed to fetch users (Axios service)');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch users using fetchUsers function
  const fetchUsersWithFetch = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError('Failed to fetch users (fetch)');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Direct fetch test
  const testDirectFetch = () => {
    setLoading(true);
    setError(null);

    fetch('http://localhost:5000/api/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => {
        setError('Direct fetch failed');
        console.error(err);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">API Testing Dashboard</h2>

      {/* API Status */}
      <div className="mb-6 flex items-center space-x-2">
        <span className="text-sm font-medium text-gray-700">API Status:</span>
        <span
          className={`px-2 py-1 rounded text-xs font-medium ${
            apiStatus === 'connected'
              ? 'bg-green-100 text-green-800'
              : apiStatus === 'disconnected'
              ? 'bg-red-100 text-red-800'
              : 'bg-yellow-100 text-yellow-800'
          }`}
        >
          {apiStatus === 'connected'
            ? 'Connected'
            : apiStatus === 'disconnected'
            ? 'Disconnected'
            : 'Checking...'}
        </span>
      </div>

      {/* API Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <button
          onClick={fetchUsersWithService}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Loading...' : 'Fetch Users (Axios)'}
        </button>

        <button
          onClick={fetchUsersWithFetch}
          disabled={loading}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? 'Loading...' : 'Fetch Users (Fetch)'}
        </button>

        <button
          onClick={testDirectFetch}
          disabled={loading}
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 disabled:opacity-50"
        >
          {loading ? 'Loading...' : 'Direct Fetch Test'}
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Users List */}
      {users.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Users Data:</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {users.map(user => (
              <div key={user.id} className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800">{user.name}</h4>
                <p className="text-gray-600 text-sm">{user.email}</p>
                <p className="text-gray-500 text-xs">ID: {user.id}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* API Endpoints Info */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Available API Endpoints:</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• <code className="bg-gray-200 px-1 rounded">GET /api/components</code> - Fetch component data</li>
          <li>• <code className="bg-gray-200 px-1 rounded">POST /api/components</code> - Save component data</li>
          <li>• <code className="bg-gray-200 px-1 rounded">GET /api/users</code> - Fetch users data</li>
          <li>• <code className="bg-gray-200 px-1 rounded">GET /health</code> - Health check</li>
        </ul>
      </div>
    </div>
  );
};

export default ApiDemo;
