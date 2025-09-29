import React, { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SearchForm from '../components/SearchForm.jsx'
import PropertyList from '../components/PropertyList.jsx'
import { getProperties } from '../utils/storage.js'

export default function Home() {
  const navigate = useNavigate()
  const [filters, setFilters] = useState({})
  const all = getProperties()

  const featured = useMemo(() => {
    const list = [...all]
    list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
    return list.slice(0, 6)
  }, [all])

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <h1>Find your next home</h1>
            <p className="muted">Search thousands of verified rentals across the country.</p>
            <SearchForm initialFilters={filters} onChange={setFilters} />
            <button className="button primary" onClick={() => navigate('/rentals')}>Search Rentals</button>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Properties</h2>
            <Link className="link" to="/rentals">View all</Link>
          </div>
          <PropertyList properties={featured} />
        </div>
      </section>
    </div>
  )
}

