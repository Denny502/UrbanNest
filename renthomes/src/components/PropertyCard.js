import React, { useState } from 'react';
import PropertyModal from './PropertyModal';
import './PropertyCard.css';

const PropertyCard = ({ property, onEdit, onDelete, showActions = false }) => {
  const [showModal, setShowModal] = useState(false);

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
    // Fallback to placeholder if no valid image
    return 'https://via.placeholder.com/400x250/f0f0f0/666666?text=Property+Image';
  };

  const handleCardClick = () => {
    if (!showActions) {
      setShowModal(true);
    }
  };

  return (
    <>
      <div className="property-card" onClick={handleCardClick}>
        <div className="property-image">
          <img 
            src={getImageUrl(property.image)} 
            alt={property.title}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x250/f0f0f0/666666?text=Property+Image';
            }}
          />
          <div className="property-badge">
            {property.status || 'Available'}
          </div>
        </div>

        <div className="property-content">
          <div className="property-header">
            <h3 className="property-title">{property.title}</h3>
            <div className="property-price">
              {formatPrice(property.price)}/month
            </div>
          </div>

          <div className="property-details">
            <div className="property-location">
              📍 {property.location}
            </div>
            <div className="property-features">
              <span className="feature">
                🛏️ {property.bedrooms} {property.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}
              </span>
              {property.bathrooms && (
                <span className="feature">
                  🚿 {property.bathrooms} {property.bathrooms === 1 ? 'Bath' : 'Baths'}
                </span>
              )}
            </div>
          </div>

          <div className="property-description">
            <p>{property.description?.substring(0, 100)}...</p>
          </div>

          {showActions && (
            <div className="property-actions" onClick={(e) => e.stopPropagation()}>
              <button 
                className="edit-btn"
                onClick={() => onEdit(property)}
              >
                Edit
              </button>
              <button 
                className="delete-btn"
                onClick={() => onDelete(property.id)}
              >
                Delete
              </button>
            </div>
          )}

          {!showActions && (
            <div className="property-footer">
              <button className="view-details-btn">
                View Details
              </button>
              <div className="property-agent">
                Agent: {property.agentName || 'RentHomes Agent'}
              </div>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <PropertyModal
          property={property}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
};

export default PropertyCard;