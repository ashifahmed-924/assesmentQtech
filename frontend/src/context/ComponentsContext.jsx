import React, { createContext, useContext, useReducer, useEffect, useCallback, useRef, useState, useMemo } from 'react';
import { apiService } from '../services/apiService';

const ComponentsContext = createContext();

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

// Reducer for managing component state
const componentsReducer = (state, action) => {
  switch (action.type) {
    case 'SET_COMPONENTS':
      return action.payload;
    case 'UPDATE_HEADER':
      return {
        ...state,
        header: { ...state.header, ...action.payload }
      };
    case 'UPDATE_NAVBAR':
      return {
        ...state,
        navbar: { ...state.navbar, ...action.payload }
      };
    case 'UPDATE_FOOTER':
      return {
        ...state,
        footer: { ...state.footer, ...action.payload }
      };
    case 'UPDATE_NAVBAR_LINK':
      const { index, link } = action.payload;
      const updatedLinks = [...state.navbar.links];
      updatedLinks[index] = { ...updatedLinks[index], ...link };
      return {
        ...state,
        navbar: { ...state.navbar, links: updatedLinks }
      };
    default:
      return state;
  }
};

export const ComponentsProvider = ({ children }) => {
  const [components, dispatch] = useReducer(componentsReducer, defaultComponents);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const saveTimeoutRef = useRef(null);
  const componentsRef = useRef(components);

  // Keep ref in sync with state
  useEffect(() => {
    componentsRef.current = components;
  }, [components]);

  // Load components from localStorage or API
  useEffect(() => {
    const loadComponents = async () => {
      try {
        // Try to load from localStorage first
        const savedComponents = localStorage.getItem('components');
        if (savedComponents) {
          dispatch({ type: 'SET_COMPONENTS', payload: JSON.parse(savedComponents) });
        }

        // Try to fetch from API
        const apiBase = import.meta.env.VITE_API_BASE;
        if (apiBase) {
          const response = await apiService.getComponents();
          dispatch({ type: 'SET_COMPONENTS', payload: response });
          // Save to localStorage
          localStorage.setItem('components', JSON.stringify(response));
        }
      } catch (err) {
        console.warn('Failed to load from API, using localStorage or defaults:', err.message);
        setError('Using offline data');
      } finally {
        setLoading(false);
      }
    };

    loadComponents();
  }, []);

  // Debounced save function
  const debouncedSave = useCallback(() => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    
    saveTimeoutRef.current = setTimeout(async () => {
      try {
        const currentComponents = componentsRef.current;
        localStorage.setItem('components', JSON.stringify(currentComponents));
        
        const apiBase = import.meta.env.VITE_API_BASE;
        if (apiBase) {
          await apiService.saveComponents(currentComponents);
          setError(null);
        }
      } catch (err) {
        console.warn('Failed to save to API, saved to localStorage only:', err.message);
        setError('Saved locally only');
      }
    }, 1000);
  }, []);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, []);

  // Stable update functions that don't cause re-renders
  const updateHeader = useCallback((headerData) => {
    dispatch({ type: 'UPDATE_HEADER', payload: headerData });
    debouncedSave();
  }, [debouncedSave]);

  const updateNavbar = useCallback((navbarData) => {
    dispatch({ type: 'UPDATE_NAVBAR', payload: navbarData });
    debouncedSave();
  }, [debouncedSave]);

  const updateFooter = useCallback((footerData) => {
    dispatch({ type: 'UPDATE_FOOTER', payload: footerData });
    debouncedSave();
  }, [debouncedSave]);

  const updateNavbarLink = useCallback((index, linkData) => {
    dispatch({ type: 'UPDATE_NAVBAR_LINK', payload: { index, link: linkData } });
    debouncedSave();
  }, [debouncedSave]);

  // Memoized context value
  const contextValue = useMemo(() => ({
    components,
    loading,
    error,
    updateHeader,
    updateNavbar,
    updateFooter,
    updateNavbarLink
  }), [components, loading, error, updateHeader, updateNavbar, updateFooter, updateNavbarLink]);

  return (
    <ComponentsContext.Provider value={contextValue}>
      {children}
    </ComponentsContext.Provider>
  );
};

export const useComponents = () => {
  const context = useContext(ComponentsContext);
  if (!context) {
    throw new Error('useComponents must be used within a ComponentsProvider');
  }
  return context;
};