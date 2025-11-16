import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Car, Menu, X, LogIn } from "lucide-react";

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleCloseMenu = () => setIsMenuOpen(false);

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* LOGO */}
          <Link
            to="/"
            className="flex items-center space-x-2 text-gray-800 font-bold"
            onClick={handleCloseMenu}
          >
            <Car className="h-8 w-8" />
            <span className="text-xl">Apex Drive</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8 font-medium">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/cars" className="nav-link">Cars</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/review" className="nav-link">Review</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </div>

          {/* Desktop Login Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/login"
              className="py-1 px-2 flex items-center gap-2 rounded hover:bg-gray-200 transition"
            >
              <LogIn className="h-4 w-4" />
              Login
            </Link>
            <Link
              to="/register"
              className="py-1 px-3 rounded bg-blue-500 text-white hover:bg-blue-700 transition"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-4 pb-3 space-y-2 bg-white border-t">

              <Link to="/" className="mobile-link" onClick={handleCloseMenu}>Home</Link>
              <Link to="/cars" className="mobile-link" onClick={handleCloseMenu}>Cars</Link>
              <Link to="/about" className="mobile-link" onClick={handleCloseMenu}>About</Link>
              <Link to="/review" className="mobile-link" onClick={handleCloseMenu}>Review</Link>
              <Link to="/contact" className="mobile-link" onClick={handleCloseMenu}>Contact</Link>

              {/* Login Buttons in Mobile */}
              <div className="pt-3 flex gap-3">
                <Link
                  to="/login"
                  className="py-2 px-3 rounded flex items-center gap-2 border w-full justify-center"
                  onClick={handleCloseMenu}
                >
                  <LogIn className="h-4 w-4" />
                  Login
                </Link>
                <Link
                  to="/register"
                  className="py-2 px-3 rounded bg-blue-500 text-white w-full text-center"
                  onClick={handleCloseMenu}
                >
                  Sign Up
                </Link>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* Small Tailwind Utility Styles */}
      <style>{`
        .nav-link {
          color: #444;
          transition: 0.3s;
        }
        .nav-link:hover {
          color: #1d4ed8;
        }
        .mobile-link {
          display: block;
          color: #444;
          padding: 8px 0;
          font-size: 16px;
        }
        .mobile-link:hover {
          color: #1d4ed8;
        }
      `}</style>
    </nav>
  );
};

export default Nav;
