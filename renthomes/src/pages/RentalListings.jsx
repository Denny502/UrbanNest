import React, { useMemo, useState } from 'react'
import SearchForm from '../components/SearchForm.jsx'
import PropertyList from '../components/PropertyList.jsx'
import PropertyModal from '../components/PropertyModal.jsx'
import { getProperties } from '../utils/storage.js'

function applyFilters(properties, filters) {
  let res = [...properties]
  if (filters.query) {
    const q = filters.query.toLowerCase()
    res = res.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
  }
  if (filters.location) {
    const l = filters.location.toLowerCase()
    res = res.filter(p => p.location.toLowerCase().includes(l))
  }
  if (filters.minPrice) res = res.filter(p => Number(p.price) >= Number(filters.minPrice))
  if (filters.maxPrice) res = res.filter(p => Number(p.price) <= Number(filters.maxPrice))
  if (filters.bedrooms) res = res.filter(p => Number(p.bedrooms) >= Number(filters.bedrooms))
  switch (filters.sortBy) {
    case 'priceAsc':
      res.sort((a, b) => Number(a.price) - Number(b.price))
      break
    case 'priceDesc':
      res.sort((a, b) => Number(b.price) - Number(a.price))
      break
    case 'bedrooms':
      res.sort((a, b) => Number(b.bedrooms) - Number(a.bedrooms))
      break
    default:
      res.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
  }
  return res
}

export default function RentalListings() {
  const [filters, setFilters] = useState({ sortBy: 'date' })
  const [selected, setSelected] = useState(null)
  const all = getProperties()
  const properties = useMemo(() => applyFilters(all, filters), [all, filters])

  return (
    <div className="rentals-page">
      <section className="section">
        <div className="container">
          <h1>Rental Listings</h1>
          <SearchForm initialFilters={filters} onChange={setFilters} />
          <PropertyList properties={properties} onSelect={setSelected} />
        </div>
      </section>
      <PropertyModal property={selected} onClose={() => setSelected(null)} onContact={() => alert('Agent contacted!')} />
    </div>
  )
}

