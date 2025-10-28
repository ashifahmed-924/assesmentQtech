import React from 'react';
import { useComponents } from '../context/ComponentsContext';

const Navbar = () => {
  const { components } = useComponents();

  return (
    <nav className="bg-gray-800 text-white py-4">
      <div className="container mx-auto px-4">
        <div className="flex justify-center space-x-8">
          {components.navbar.links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              className="hover:text-blue-300 transition-colors duration-200 font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

