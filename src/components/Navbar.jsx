// src/components/Navbar.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/useThemeStore';

function Navbar() {
  const { isAuthenticated, logout } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore(); // ✅ Get theme actions
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
      navigate('/login');
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          Student Management
        </Link>
        
        <ul className="navbar-nav">
          {/* ✅ Theme Toggle Button */}
          <li>
            <button 
              onClick={toggleTheme} 
              className="theme-toggle-btn"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
          </li>
          
          {isAuthenticated ? (
            <>
              {/* <li>
                <Link to="/students">Students</Link>
              </li>
              <li>
                <Link to="/students/add">Add Student</Link>
              </li> */}
              <li>
                <button onClick={handleLogout}>Logout</button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/register">Register</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;