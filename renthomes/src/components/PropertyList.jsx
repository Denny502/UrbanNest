import React from 'react'
import PropertyCard from './PropertyCard.jsx'

export default function PropertyList({ properties, onSelect }) {
  if (!properties?.length) {
    return <p className="muted">No properties match your criteria.</p>
  }
  return (
    <div className="property-grid">
      {properties.map((p) => (
        <PropertyCard key={p.id} property={p} onClick={onSelect} />
      ))}
    </div>
  )
}

