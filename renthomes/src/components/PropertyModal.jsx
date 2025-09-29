import React from 'react'

export default function PropertyModal({ property, onClose, onContact }) {
  if (!property) return null
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal large">
        <div className="modal-header">
          <h3>{property.title}</h3>
          <button className="icon-button" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="modal-body property-modal">
          <div className="image">
            {property.image ? <img src={property.image} alt={property.title} /> : <div className="placeholder" />}
          </div>
          <div className="details">
            <p className="muted">{property.location} • {property.bedrooms} bedrooms</p>
            <p className="price">${Number(property.price).toLocaleString()}</p>
            <p>{property.description}</p>
            <div className="actions">
              <button className="button" onClick={() => onContact?.(property)}>Contact Agent</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

