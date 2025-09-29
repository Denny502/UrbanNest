import React from 'react';
import './PropertyModal.css';

const PropertyModal = ({ property, onClose }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getImageUrl = (imageData) => {
    if (typeof imageData === 'string' && imageData.startsWith('data:')) {
      return imageData;
    }
    return 'https://via.placeholder.com/600x400/f0f0f0/666666?text=Property+Image';
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleContactAgent = () => {
    // Simulate contact functionality
    alert(`Thank you for your interest! We'll connect you with ${property.agentName || 'our agent'} soon.`);
  };

  return (
    <div className="property-modal-overlay" onClick={handleOverlayClick}>
      <div className="property-modal">
        <div className="modal-header">
          <h2>{property.title}</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-content">
          <div className="property-image-section">
            <img 
              src={getImageUrl(property.image)} 
              alt={property.title}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/600x400/f0f0f0/666666?text=Property+Image';
              }}
            />
          </div>

          <div className="property-info-section">
            <div className="price-location">
              <div className="modal-price">
                {formatPrice(property.price)}/month
              </div>
              <div className="modal-location">
                📍 {property.location}
              </div>
            </div>

            <div className="property-features-grid">
              <div className="feature-item">
                <span className="feature-icon">🛏️</span>
                <span className="feature-text">
                  {property.bedrooms} {property.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}
                </span>
              </div>
              
              {property.bathrooms && (
                <div className="feature-item">
                  <span className="feature-icon">🚿</span>
                  <span className="feature-text">
                    {property.bathrooms} {property.bathrooms === 1 ? 'Bathroom' : 'Bathrooms'}
                  </span>
                </div>
              )}
              
              {property.area && (
                <div className="feature-item">
                  <span className="feature-icon">📐</span>
                  <span className="feature-text">{property.area} sq ft</span>
                </div>
              )}
              
              <div className="feature-item">
                <span className="feature-icon">🏠</span>
                <span className="feature-text">{property.status || 'Available'}</span>
              </div>
            </div>

            <div className="property-description-section">
              <h3>Description</h3>
              <p>{property.description || 'No description available.'}</p>
            </div>

            <div className="agent-info-section">
              <h3>Contact Information</h3>
              <div className="agent-details">
                <div className="agent-name">
                  👤 Agent: {property.agentName || 'RentHomes Agent'}
                </div>
                <div className="agent-contact">
                  📧 Email: {property.agentEmail || 'contact@renthomes.com'}
                </div>
                <div className="agent-phone">
                  📞 Phone: {property.agentPhone || '(555) 123-4567'}
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="contact-btn" onClick={handleContactAgent}>
                Contact Agent
              </button>
              <button className="save-btn">
                Save Property
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyModal;