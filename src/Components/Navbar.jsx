import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  // Mobile menu ke toggle state ke liye
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate(); // Buttons se navigate karne ke liye

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Left Side: Logo & Company Name */}
          <Link to="/" className="flex items-center space-x-3 cursor-pointer">
            {/* SVG Logo */}
            <svg 
              className="w-8 h-8 text-indigo-600" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
            <span className="text-xl font-bold text-blue-800 tracking-tight">
             SHOPZILLA
            </span>
          </Link>

          {/* Center: Navigation Links (Desktop) - FIXED TYPO HERE */}
          <div className="hidden md:flex space-x-8 font-medium">
            <Link to="/shop" className="text-gray-600 hover:text-indigo-600 transition duration-200">Shop</Link>
            <Link to="/about" className="text-gray-600 hover:text-indigo-600 transition duration-200">About</Link>
            <Link to="/contact" className="text-gray-600 hover:text-indigo-600 transition duration-200">Contact</Link>
          </div>

          {/* Right Side: Auth Buttons (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={() => navigate('/login')} 
              className="text-gray-600 hover:text-indigo-600 font-medium transition duration-200"
            >
              Login
            </button>
            <button 
              onClick={() => navigate('/register')} 
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition duration-200"
            >
              Register
            </button>
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu - UPDATED WITH LINKS & AUTO-CLOSE */}
      {isOpen && (
        <div className="md:hidden bg-gray-50 border-t border-gray-100 px-4 pt-2 pb-4 space-y-3 shadow-inner">
          <Link 
            to="/shop" 
            onClick={() => setIsOpen(false)} 
            className="block text-gray-600 hover:text-indigo-600 font-medium py-1"
          >
            Shop
          </Link>
          <Link 
            to="/about" 
            onClick={() => setIsOpen(false)} 
            className="block text-gray-600 hover:text-indigo-600 font-medium py-1"
          >
            About
          </Link>
          <Link 
            to="/contact" 
            onClick={() => setIsOpen(false)} 
            className="block text-gray-600 hover:text-indigo-600 font-medium py-1"
          >
            Contact
          </Link>
          
          <div className="pt-2 border-t border-gray-200 flex flex-col space-y-2">
            <button 
              onClick={() => { navigate('/login'); setIsOpen(false); }} 
              className="w-full text-center text-gray-600 hover:text-indigo-600 font-medium py-2"
            >
              Login
            </button>
            <button 
              onClick={() => { navigate('/register'); setIsOpen(false); }} 
              className="w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition duration-200"
            >
              Register
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;