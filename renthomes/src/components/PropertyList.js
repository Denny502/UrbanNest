import React from 'react';
import PropertyCard from './PropertyCard';
import './PropertyList.css';

const PropertyList = ({ 
  properties, 
  showActions = false, 
  onEdit, 
  onDelete,
  emptyMessage = "No properties found",
  emptyDescription = "There are no properties to display at the moment."
}) => {
  if (!properties || properties.length === 0) {
    return (
      <div className="property-list-empty">
        <div className="empty-state">
          <div className="empty-icon">🏠</div>
          <h3>{emptyMessage}</h3>
          <p>{emptyDescription}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="property-list">
      <div className="properties-grid">
        {properties.map(property => (
          <PropertyCard
            key={property.id}
            property={property}
            showActions={showActions}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default PropertyList;