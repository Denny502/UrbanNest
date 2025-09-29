import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = ({ onShowSignup }) => {
  return (
    <footer className="main-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>RentHomes</h3>
            <p>Your trusted partner in finding the perfect rental property.</p>
            <div className="cta-section">
              <p className="cta-text">Are you a property owner or agent?</p>
              <button onClick={onShowSignup} className="cta-button">
                Join as Agent
              </button>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/rentals">Rentals</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><Link to="/support">Help Center</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/location">Locations</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p>📧 info@renthomes.com</p>
              <p>📞 (555) 123-4567</p>
              <p>📍 123 Real Estate St, City, State 12345</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 RentHomes. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;