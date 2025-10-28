import React from 'react';
import { useComponents } from '../context/ComponentsContext';

const Footer = () => {
  const { components } = useComponents();

  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div>
            <h3 className="text-lg font-semibold mb-2">Contact</h3>
            <p className="text-gray-300">{components.footer.email}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Phone</h3>
            <p className="text-gray-300">{components.footer.phone}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Address</h3>
            <p className="text-gray-300">{components.footer.address}</p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-6 pt-6 text-center">
          <p className="text-gray-400">&copy; 2024 Dashboard. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

