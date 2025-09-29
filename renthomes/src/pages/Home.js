import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SearchForm from '../components/SearchForm';
import PropertyCard from '../components/PropertyCard';
import './Home.css';

const Home = () => {
  const [featuredProperties, setFeaturedProperties] = useState([]);

  useEffect(() => {
    // Load featured properties from localStorage
    const properties = JSON.parse(localStorage.getItem('agentProperties') || '[]');
    // Show up to 6 most recent properties as featured
    const featured = properties.slice(0, 6);
    setFeaturedProperties(featured);
  }, []);

  const handleSearch = (searchData) => {
    // Store search data in sessionStorage and navigate to rentals
    sessionStorage.setItem('searchData', JSON.stringify(searchData));
    window.location.href = '/rentals';
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-overlay"></div>
          <div className="container">
            <div className="hero-content">
              <h1 className="hero-title">
                Find Your Perfect
                <span className="highlight"> Rental Home</span>
              </h1>
              <p className="hero-subtitle">
                Discover thousands of rental properties from trusted agents and landlords.
                Your dream home is just a search away.
              </p>
              
              <div className="hero-search">
                <SearchForm onSearch={handleSearch} />
              </div>

              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-number">10,000+</span>
                  <span className="stat-label">Properties</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Trusted Agents</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Cities</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Properties</h2>
            <p>Handpicked properties from our trusted agents</p>
          </div>

          {featuredProperties.length > 0 ? (
            <div className="properties-grid">
              {featuredProperties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="no-properties">
              <div className="no-properties-content">
                <h3>No Properties Available Yet</h3>
                <p>Be the first to discover amazing rental properties!</p>
                <Link to="/rentals" className="browse-btn">
                  Browse All Rentals
                </Link>
              </div>
            </div>
          )}

          {featuredProperties.length > 0 && (
            <div className="view-all-section">
              <Link to="/rentals" className="view-all-btn">
                View All Properties
                <span className="arrow">→</span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose RentHomes?</h2>
            <p>We make finding your next home simple and stress-free</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏠</div>
              <h3>Verified Properties</h3>
              <p>All properties are verified by our team to ensure quality and authenticity.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Advanced Search</h3>
              <p>Filter by location, price, bedrooms, and more to find exactly what you need.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Trusted Agents</h3>
              <p>Connect directly with verified agents and landlords for seamless communication.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Easy to Use</h3>
              <p>User-friendly interface that works perfectly on all your devices.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Quick Response</h3>
              <p>Get instant responses from property owners and schedule viewings fast.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Secure Platform</h3>
              <p>Your data is protected with industry-standard security measures.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Find Your Dream Home?</h2>
            <p>Start your search today and discover thousands of rental properties.</p>
            <div className="cta-buttons">
              <Link to="/rentals" className="cta-primary">
                Start Searching
              </Link>
              <Link to="/contact" className="cta-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;