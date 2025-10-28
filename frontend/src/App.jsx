import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ComponentsProvider } from './context/ComponentsContext';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import { fetchUsers } from './services/apiService';

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Navbar />
      <main className="flex-grow bg-gray-100 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Welcome to Dashboard
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              This is a demo page showcasing the editable components. 
              Visit the dashboard to customize the header, navigation, and footer.
            </p>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="p-4">
                  <h4 className="font-semibold text-gray-700 mb-2">Editable Header</h4>
                  <p className="text-gray-600 text-sm">
                    Customize the title and upload images using Cloudinary integration.
                  </p>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-gray-700 mb-2">Navigation Links</h4>
                  <p className="text-gray-600 text-sm">
                    Edit navigation labels and URLs to match your content.
                  </p>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-gray-700 mb-2">Footer Information</h4>
                  <p className="text-gray-600 text-sm">
                    Update contact details, phone, and address information.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8 space-x-4">
              <a
                href="/dashboard"
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Go to Dashboard
              </a>
              <button
                onClick={() => {
                  fetch("http://localhost:5000/api/users")
                    .then(res => res.json())
                    .then(data => {
                      console.log('API Test Result:', data);
                      alert(`API Test Successful! Found ${data.length} users. Check console for details.`);
                    })
                    .catch(err => {
                      console.error('API Test Error:', err);
                      alert('API Test Failed! Check console for details.');
                    });
                }}
                className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Test API Call
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <ComponentsProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </ComponentsProvider>
  );
}

export default App;

