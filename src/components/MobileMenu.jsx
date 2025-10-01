// src/components/MobileMenu.jsx
import { useState } from 'react';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <a href="/" className="text-xl font-bold text-blue-600">My Charity</a>
            <div className="hidden md:flex space-x-4 ml-10">
              <a href="/" className="text-gray-700 hover:text-blue-600">Home</a>
              <a href="/about" className="text-gray-700 hover:text-blue-600">About</a>
              <a href="/charities" className="text-gray-700 hover:text-blue-600">Charities</a>
              <a href="/contact" className="text-gray-700 hover:text-blue-600">Contact</a>
            </div>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden px-4 pb-4">
          <a href="/" className="block py-2 text-gray-700 hover:text-blue-600">Home</a>
          <a href="/about" className="block py-2 text-gray-700 hover:text-blue-600">About</a>
          <a href="/charities" className="block py-2 text-gray-700 hover:text-blue-600">Charities</a>
          <a href="/contact" className="block py-2 text-gray-700 hover:text-blue-600">Contact</a>
        </div>
      )}
    </nav>
  );
}
