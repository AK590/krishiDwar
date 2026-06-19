import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar({ user, onLogout, theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-icon">🌿</span>
          <span className="logo-text">Kheti<span className="accent">Dwar</span></span>
        </Link>

        <div className="nav-right-actions-mobile">
          <button onClick={onToggleTheme} className="theme-toggle-btn-mobile" aria-label="Toggle Theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button className={`menu-toggle ${isOpen ? 'open' : ''}`} onClick={toggleMenu} aria-label="Toggle Navigation">
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>

        <ul className={`nav-menu ${isOpen ? 'show' : ''}`}>
          <li className="nav-item">
            <Link to="/" className={`nav-link ${isActive('/')}`} onClick={closeMenu}>Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className={`nav-link ${isActive('/about')}`} onClick={closeMenu}>About Us</Link>
          </li>
          <li className="nav-item">
            <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`} onClick={closeMenu}>Dashboard</Link>
          </li>
          <li className="nav-item">
            <Link to="/ui-demo" className={`nav-link ${isActive('/ui-demo')}`} onClick={closeMenu}>UI Library</Link>
          </li>
          <li className="nav-item theme-toggle-container">
            <button onClick={() => { onToggleTheme(); closeMenu(); }} className="theme-toggle-btn" aria-label="Toggle Theme">
              {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>
          </li>
          <li className="nav-item">
            {user ? (
              <div className="user-nav-actions">
                <span className="user-greeting">👋 {user.name}</span>
                <button onClick={() => { onLogout(); closeMenu(); }} className="nav-logout-btn">Logout</button>
              </div>
            ) : (
              <Link to="/login" className="nav-link-btn" onClick={closeMenu}>Login</Link>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
}
