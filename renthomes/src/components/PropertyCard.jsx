import React from 'react'

export default function PropertyCard({ property, onClick }) {
  return (
    <article className="property-card" onClick={() => onClick?.(property)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') onClick?.(property) }}>
      <div className="thumb">
        {property.image ? (
          <img src={property.image} alt={property.title} />
        ) : (
          <div className="placeholder" aria-hidden>
            <span>No image</span>
          </div>
        )}
      </div>
      <div className="content">
        <h4>{property.title}</h4>
        <p className="muted">{property.location} • {property.bedrooms} bed</p>
        <p className="price">${Number(property.price).toLocaleString()}</p>
      </div>
    </article>
  )
}

