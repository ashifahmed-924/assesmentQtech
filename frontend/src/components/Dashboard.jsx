import React, { useState, useCallback, memo, useMemo } from 'react';
import { useComponents } from '../context/ComponentsContext';
import ApiDemo from './ApiDemo';

/*
  Final corrected Dashboard component:
  - Extracted small memoized subcomponents (HeaderEditor, NavbarEditor, LinkRow, FooterEditor)
  - Handlers are stable via useCallback
  - Avoids creating new handler functions inline inside the list mapping (LinkRow creates its own stable handlers)
  - Keeps controlled inputs and stable keys so inputs won't lose focus on typing
*/

const MemoizedInput = memo(({ value, onChange, type = 'text', className, ...props }) => (
  <input type={type} value={value} onChange={onChange} className={className} {...props} />
));

const MemoizedTextarea = memo(({ value, onChange, className, ...props }) => (
  <textarea value={value} onChange={onChange} className={className} {...props} />
));

/* LinkRow: a memoized row for each navbar link. It creates stable handlers bound to the index.
   Because LinkRow is memoized and only re-renders when `link` changes, the input won't remount
   and the focus will remain stable while typing.
*/
const LinkRow = memo(function LinkRow({ link, index, updateNavbarLink }) {
  const handleLabel = useCallback((e) => {
    updateNavbarLink(index, { label: e.target.value });
  }, [index, updateNavbarLink]);

  const handleUrl = useCallback((e) => {
    updateNavbarLink(index, { url: e.target.value });
  }, [index, updateNavbarLink]);

  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <h3 className="text-lg font-semibold text-gray-700 mb-3">Link {index + 1}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Label</label>
          <MemoizedInput
            type="text"
            value={link.label}
            onChange={handleLabel}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">URL</label>
          <MemoizedInput
            type="text"
            value={link.url}
            onChange={handleUrl}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
});

/* HeaderEditor: memoized. Receives minimal props and stable handlers from parent */
const HeaderEditor = memo(function HeaderEditor({ header, updateHeader, handleImageUpload }) {
  const handleTitleChange = useCallback((e) => updateHeader({ title: e.target.value }), [updateHeader]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Header Settings</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
        <MemoizedInput
          type="text"
          value={header.title}
          onChange={handleTitleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Header Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {header.imageUrl && (
          <div className="mt-2">
            <img
              src={header.imageUrl}
              alt="Preview"
              className="max-w-xs max-h-32 object-contain rounded border"
            />
          </div>
        )}
      </div>
    </div>
  );
});

/* NavbarEditor: memoized wrapper that maps LinkRow */
const NavbarEditor = memo(function NavbarEditor({ navbar, updateNavbarLink }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Navigation Settings</h2>
      {navbar.links.map((link, index) => (
        <LinkRow key={link.id ?? index} link={link} index={index} updateNavbarLink={updateNavbarLink} />
      ))}
    </div>
  );
});

/* FooterEditor: memoized */
const FooterEditor = memo(function FooterEditor({ footer, updateFooter }) {
  const handleEmail = useCallback((e) => updateFooter({ email: e.target.value }), [updateFooter]);
  const handlePhone = useCallback((e) => updateFooter({ phone: e.target.value }), [updateFooter]);
  const handleAddress = useCallback((e) => updateFooter({ address: e.target.value }), [updateFooter]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Footer Settings</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
        <MemoizedInput
          type="email"
          value={footer.email}
          onChange={handleEmail}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
        <MemoizedInput
          type="tel"
          value={footer.phone}
          onChange={handlePhone}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
        <MemoizedTextarea
          value={footer.address}
          onChange={handleAddress}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
});

const Dashboard = () => {
  const { components, updateHeader, updateNavbar, updateFooter, updateNavbarLink, error } = useComponents();
  const [activeTab, setActiveTab] = useState('header');
  const [saveStatus, setSaveStatus] = useState('');

  // Manual save function
  const handleManualSave = useCallback(async () => {
    setSaveStatus('Saving...');
    try {
      const apiBase = import.meta.env.VITE_API_BASE;
      if (apiBase) {
        const response = await fetch(`${apiBase}/api/components`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(components),
        });
        if (response.ok) {
          setSaveStatus('Saved successfully');
          setTimeout(() => setSaveStatus(''), 3000);
        } else {
          setSaveStatus('Save failed');
          setTimeout(() => setSaveStatus(''), 3000);
        }
      } else {
        setSaveStatus('No API base configured');
        setTimeout(() => setSaveStatus(''), 3000);
      }
    } catch {
      setSaveStatus('Save failed');
      setTimeout(() => setSaveStatus(''), 3000);
    }
  }, [components]);

  // Cloudinary upload (stable)
  const uploadToCloudinary = useCallback(async (file) => {
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
    if (!cloudName || !uploadPreset) throw new Error('Cloudinary credentials not configured');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);

    const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) throw new Error('Upload failed');
    const data = await response.json();
    return data.secure_url;
  }, []);

  // handleImageUpload: show local preview quickly, then upload and set final url.
  const handleImageUpload = useCallback(async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // show data URL immediately for quick feedback
    const reader = new FileReader();
    reader.onload = (e) => updateHeader({ imageUrl: e.target.result });
    reader.readAsDataURL(file);

    try {
      const imageUrl = await uploadToCloudinary(file);
      updateHeader({ imageUrl });
    } catch (err) {
      console.error('Upload failed:', err);
      // optionally notify user via UI toast rather than alert
    }
  }, [uploadToCloudinary, updateHeader]);

  // Stable tabs array (memoized to avoid recreating during render)
  const tabs = useMemo(() => ([
    { id: 'header', label: 'Header' },
    { id: 'navbar', label: 'Navigation' },
    { id: 'footer', label: 'Footer' },
    { id: 'api', label: 'API Demo' },
  ]), []);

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

          {saveStatus && (
            <div className={`px-4 py-3 rounded mb-6 ${
              saveStatus.includes('Saved successfully') ? 'bg-green-100 border border-green-400 text-green-700' :
              saveStatus.includes('Save failed') ? 'bg-red-100 border border-red-400 text-red-700' :
              'bg-blue-100 border border-blue-400 text-blue-700'
            }`}>
              {saveStatus}
            </div>
          )}

          {/* Tabs */}
          <div className="flex space-x-1 mb-8">
            {tabs.map(tab => (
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
            {activeTab === 'header' && (
              <HeaderEditor header={components.header} updateHeader={updateHeader} handleImageUpload={handleImageUpload} />
            )}
            {activeTab === 'navbar' && (
              <NavbarEditor navbar={components.navbar} updateNavbarLink={updateNavbarLink} />
            )}
            {activeTab === 'footer' && (
              <FooterEditor footer={components.footer} updateFooter={updateFooter} />
            )}
            {activeTab === 'api' && <ApiDemo />}
          </div>

          {/* Actions */}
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
