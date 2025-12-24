import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const categories = [
  { name: 'All Products', path: '/products' },
  { name: 'Fruits & Veggies', path: '/products/fruits-veggies' },
  { name: 'Electronics', path: '/products/electronics' },
  { name: 'Dairy Products', path: '/products/dairy' },
  { name: 'Snacks & Drinks', path: '/products/snacks-drinks' },
  { name: 'Fashion & Selfcare', path: '/products/fashion-selfcare' },
  { name: 'Household Essentials', path: '/products/household' },
  { name: 'Kids', path: '/products/kids' },
  { name: 'Trending', path: '/products/trending' }
];

function Navbar({ user, onLogout, cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-top">
        <div className="container">
          <div className="navbar-content">
            <Link to="/" className="logo">
              <span className="logo-icon">🛒</span>
              <span className="logo-text">FreshGrocer</span>
            </Link>

            <div className="search-bar">
              <input 
                type="text" 
                placeholder="Search for products, categories..." 
                className="search-input"
              />
              <button className="search-btn">
                <span>🔍</span>
              </button>
            </div>

            <div className="navbar-actions">
              {user ? (
                <>
                  <div className="user-menu">
                    <span className="user-icon">👤</span>
                    <span className="user-name">Hi, {user.name || user.username}</span>
                  </div>
                  <button onClick={onLogout} className="btn-logout">
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/auth" className="btn btn-primary">
                  Login / Sign Up
                </Link>
              )}
              
              <Link to="/cart" className="cart-icon-wrapper">
                <span className="cart-icon">🛒</span>
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </Link>
            </div>

            <button 
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      <div className={`navbar-categories ${menuOpen ? 'open' : ''}`}>
        <div className="container">
          <ul className="categories-list">
            {categories.map((category) => (
              <li key={category.path}>
                <Link 
                  to={category.path}
                  className={`category-link ${location.pathname === category.path ? 'active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
