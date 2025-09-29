import React, { useEffect, useMemo, useState } from 'react'

export default function SearchForm({ initialFilters, onChange }) {
  const [query, setQuery] = useState(initialFilters?.query || '')
  const [location, setLocation] = useState(initialFilters?.location || '')
  const [minPrice, setMinPrice] = useState(initialFilters?.minPrice || '')
  const [maxPrice, setMaxPrice] = useState(initialFilters?.maxPrice || '')
  const [bedrooms, setBedrooms] = useState(initialFilters?.bedrooms || '')
  const [sortBy, setSortBy] = useState(initialFilters?.sortBy || 'date')

  const filters = useMemo(() => ({ query, location, minPrice, maxPrice, bedrooms, sortBy }), [query, location, minPrice, maxPrice, bedrooms, sortBy])

  useEffect(() => {
    onChange?.(filters)
  }, [filters, onChange])

  return (
    <form className="search-form" onSubmit={e => e.preventDefault()} aria-label="Search and filter rentals">
      <input placeholder="Search title or description" value={query} onChange={e => setQuery(e.target.value)} />
      <input placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} />
      <input placeholder="Min Price" type="number" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
      <input placeholder="Max Price" type="number" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
      <select value={bedrooms} onChange={e => setBedrooms(e.target.value)} aria-label="Bedrooms">
        <option value="">Any beds</option>
        <option value="1">1+</option>
        <option value="2">2+</option>
        <option value="3">3+</option>
        <option value="4">4+</option>
      </select>
      <select value={sortBy} onChange={e => setSortBy(e.target.value)} aria-label="Sort by">
        <option value="date">Newest</option>
        <option value="priceAsc">Price: Low to High</option>
        <option value="priceDesc">Price: High to Low</option>
        <option value="bedrooms">Bedrooms</option>
      </select>
      <button className="button" type="button" onClick={() => onChange?.(filters)}>Apply</button>
    </form>
  )
}

