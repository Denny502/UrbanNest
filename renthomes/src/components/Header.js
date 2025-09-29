import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = ({ isAuthenticated, user, onLogout }) => {
  const location = useLocation();
  const isAgentDashboard = location.pathname === '/agent-dashboard';

  if (isAgentDashboard && isAuthenticated) {
    return (
      <header className="agent-header">
        <div className="container">
          <div className="header-content">
            <Link to="/" className="logo">
              <h1>RentHomes</h1>
            </Link>
            <div className="agent-info">
              <span className="welcome-text">Welcome, {user?.name || 'Agent'}</span>
              <button onClick={onLogout} className="logout-btn">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="main-header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <h1>RentHomes</h1>
          </Link>
          
          <nav className="main-nav">
            <Link 
              to="/" 
              className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
            >
              Home
            </Link>
            <Link 
              to="/rentals" 
              className={location.pathname === '/rentals' ? 'nav-link active' : 'nav-link'}
            >
              Rentals
            </Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
            <Link to="/support" className="nav-link">Support</Link>
            <Link to="/location" className="nav-link">Location</Link>
          </nav>

          <div className="header-actions">
            {isAuthenticated ? (
              <div className="user-menu">
                <Link to="/agent-dashboard" className="dashboard-btn">
                  Dashboard
                </Link>
                <button onClick={onLogout} className="logout-btn">
                  Logout
                </button>
              </div>
            ) : (
              <div className="auth-links">
                <Link to="/rentals" className="browse-btn">
                  Browse Properties
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;