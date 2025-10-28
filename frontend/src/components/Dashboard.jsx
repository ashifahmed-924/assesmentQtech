import React, { useState, useCallback, useMemo, memo } from 'react';
import { useComponents } from '../context/ComponentsContext';
import ApiDemo from './ApiDemo';

// Memoized input components to prevent re-renders
const MemoizedInput = memo(({ value, onChange, type = "text", className, ...props }) => (
  <input
    type={type}
    value={value}
    onChange={onChange}
    className={className}
    {...props}
  />
));

const MemoizedTextarea = memo(({ value, onChange, className, ...props }) => (
  <textarea
    value={value}
    onChange={onChange}
    className={className}
    {...props}
  />
));

const Dashboard = () => {
  const { components, updateHeader, updateNavbar, updateFooter, updateNavbarLink, error } = useComponents();
  const [activeTab, setActiveTab] = useState('header');
  const [saveStatus, setSaveStatus] = useState('');

  // Manual save function
  const handleManualSave = async () => {
    setSaveStatus('Saving...');
    try {
      const apiBase = import.meta.env.VITE_API_BASE;
      if (apiBase) {
        const response = await fetch(`${apiBase}/api/components`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(components),
        });
        if (response.ok) {
          setSaveStatus('Saved successfully');
          setTimeout(() => setSaveStatus(''), 3000);
        } else {
          setSaveStatus('Save failed');
          setTimeout(() => setSaveStatus(''), 3000);
        }
      }
    } catch (err) {
      setSaveStatus('Save failed');
      setTimeout(() => setSaveStatus(''), 3000);
    }
  };

  // Stable event handlers to prevent re-renders
  const handleHeaderTitleChange = useCallback((e) => {
    updateHeader({ title: e.target.value });
  }, [updateHeader]);

  const handleFooterEmailChange = useCallback((e) => {
    updateFooter({ email: e.target.value });
  }, [updateFooter]);

  const handleFooterPhoneChange = useCallback((e) => {
    updateFooter({ phone: e.target.value });
  }, [updateFooter]);

  const handleFooterAddressChange = useCallback((e) => {
    updateFooter({ address: e.target.value });
  }, [updateFooter]);

  const handleNavbarLabelChange = useCallback((index) => (e) => {
    updateNavbarLink(index, { label: e.target.value });
  }, [updateNavbarLink]);

  const handleNavbarUrlChange = useCallback((index) => (e) => {
    updateNavbarLink(index, { url: e.target.value });
  }, [updateNavbarLink]);

  // Cloudinary upload function
  const uploadToCloudinary = async (file) => {
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      throw new Error('Cloudinary credentials not configured');
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);

    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    const data = await response.json();
    return data.secure_url;
  };

  // Handle image upload with preview
  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
      updateHeader({ imageUrl: e.target.result });
    };
    reader.readAsDataURL(file);

    // Upload to Cloudinary
    try {
      const imageUrl = await uploadToCloudinary(file);
      updateHeader({ imageUrl });
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Image upload failed. Please try again.');
    }
  };

  const HeaderEditor = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Header Settings</h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Title
        </label>
        <MemoizedInput
          type="text"
          value={components.header.title}
          onChange={handleHeaderTitleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Header Image
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {components.header.imageUrl && (
          <div className="mt-2">
            <img 
              src={components.header.imageUrl} 
              alt="Preview" 
              className="max-w-xs max-h-32 object-contain rounded border"
            />
          </div>
        )}
      </div>
    </div>
  );

  const NavbarEditor = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Navigation Settings</h2>
      
      {components.navbar.links.map((link, index) => (
        <div key={`nav-link-${index}-${link.label}-${link.url}`} className="border border-gray-200 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Link {index + 1}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Label
              </label>
              <MemoizedInput
                type="text"
                value={link.label}
                onChange={handleNavbarLabelChange(index)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL
              </label>
              <MemoizedInput
                type="text"
                value={link.url}
                onChange={handleNavbarUrlChange(index)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const FooterEditor = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Footer Settings</h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <MemoizedInput
          type="email"
          value={components.footer.email}
          onChange={handleFooterEmailChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Phone
        </label>
        <MemoizedInput
          type="tel"
          value={components.footer.phone}
          onChange={handleFooterPhoneChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Address
        </label>
        <MemoizedTextarea
          value={components.footer.address}
          onChange={handleFooterAddressChange}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Dashboard</h1>
          <p className="text-gray-600 mb-8">
            Changes are automatically saved to localStorage and synced to the server after 1 second of inactivity.
          </p>
          
          {error && (
            <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          {/* Save Status */}
          {saveStatus && (
            <div className={`px-4 py-3 rounded mb-6 ${
              saveStatus.includes('Saved successfully') ? 'bg-green-100 border border-green-400 text-green-700' :
              saveStatus.includes('Save failed') ? 'bg-red-100 border border-red-400 text-red-700' :
              'bg-blue-100 border border-blue-400 text-blue-700'
            }`}>
              {saveStatus}
            </div>
          )}

          {/* Tab Navigation */}
          <div className="flex space-x-1 mb-8">
            {[
              { id: 'header', label: 'Header' },
              { id: 'navbar', label: 'Navigation' },
              { id: 'footer', label: 'Footer' },
              { id: 'api', label: 'API Demo' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            {activeTab === 'header' && <HeaderEditor />}
            {activeTab === 'navbar' && <NavbarEditor />}
            {activeTab === 'footer' && <FooterEditor />}
            {activeTab === 'api' && <ApiDemo />}
          </div>

          {/* Action Buttons */}
          <div className="mt-8 text-center space-x-4">
            <button
              onClick={handleManualSave}
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Save Now
            </button>
            <a
              href="/"
              className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              View Live Preview
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

