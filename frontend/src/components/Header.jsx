import React from 'react';
import { useComponents } from '../context/ComponentsContext';

const Header = () => {
  const { components } = useComponents();

  return (
    <header className="bg-blue-600 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <h1 className="text-4xl font-bold mb-2">{components.header.title}</h1>
          </div>
          {components.header.imageUrl && (
            <div className="mt-4 md:mt-0">
              <img 
                src={components.header.imageUrl} 
                alt="Header" 
                className="max-w-xs max-h-48 object-contain rounded-lg shadow-lg"
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

