// src/components/Navbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [darkMode, setDarkMode] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const NavLink = ({ to, children }) => {
    const isActive = location.pathname === to;
    return (
      <Link
        to={to}
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          isActive
            ? 'bg-white text-[#1c1f3a]'
            : 'text-gray-300 hover:text-white hover:bg-white/10'
        }`}
      >
        {children}
      </Link>
    );
  };

  return (
    <header className="bg-[#333559] shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo + Links */}
          <div className="flex items-center gap-8">
            <Link to="/" className="text-xl font-bold text-white">
              RMA
            </Link>
            <NavLink to="/search">Search</NavLink>
          </div>

          {/* Right: Auth + Dark Mode */}
          <div className="flex items-center gap-4">
            {/* Dark Mode */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              aria-label="Toggle dark mode"
            >
              {darkMode ? 'Light' : 'Dark'}
            </button>

            {/* Add inside right side, before auth */}
         <input
               type="text"
               placeholder="Search..."
               className="px-4 py-2 rounded-full bg-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/30 w-48"
        />

            {/* Auth */}
            {user ? (
              <>
                <span className="text-sm text-gray-300">Hi, {user.username}</span>
                <button
                  onClick={logout}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex items-center gap-12">
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/signup">Signup</NavLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
