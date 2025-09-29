import React, { useState, useEffect } from 'react';
import SearchForm from '../components/SearchForm';
import PropertyCard from '../components/PropertyCard';
import './RentalListings.css';

const RentalListings = () => {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [searchData, setSearchData] = useState({
    location: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: ''
  });
  const [sortBy, setSortBy] = useState('newest');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load properties from localStorage
    const loadProperties = () => {
      const storedProperties = JSON.parse(localStorage.getItem('agentProperties') || '[]');
      setProperties(storedProperties);
      setFilteredProperties(storedProperties);
      setIsLoading(false);
    };

    loadProperties();

    // Check for search data from sessionStorage (from homepage search)
    const sessionSearchData = sessionStorage.getItem('searchData');
    if (sessionSearchData) {
      const parsedSearchData = JSON.parse(sessionSearchData);
      setSearchData(parsedSearchData);
      sessionStorage.removeItem('searchData'); // Clear after use
      
      // Apply the search immediately
      setTimeout(() => {
        handleSearch(parsedSearchData);
      }, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (newSearchData) => {
    setSearchData(newSearchData);
    filterProperties(newSearchData, sortBy);
  };

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
    filterProperties(searchData, newSortBy);
  };

  const filterProperties = (searchCriteria, sortCriteria) => {
    let filtered = [...properties];

    // Apply filters
    if (searchCriteria.location) {
      filtered = filtered.filter(property =>
        property.location.toLowerCase().includes(searchCriteria.location.toLowerCase())
      );
    }

    if (searchCriteria.minPrice) {
      filtered = filtered.filter(property =>
        property.price >= parseInt(searchCriteria.minPrice)
      );
    }

    if (searchCriteria.maxPrice) {
      filtered = filtered.filter(property =>
        property.price <= parseInt(searchCriteria.maxPrice)
      );
    }

    if (searchCriteria.bedrooms) {
      filtered = filtered.filter(property =>
        property.bedrooms >= parseInt(searchCriteria.bedrooms)
      );
    }

    // Apply sorting
    switch (sortCriteria) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'bedrooms':
        filtered.sort((a, b) => b.bedrooms - a.bedrooms);
        break;
      case 'newest':
      default:
        filtered.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        break;
    }

    setFilteredProperties(filtered);
  };

  const clearFilters = () => {
    const emptySearch = {
      location: '',
      minPrice: '',
      maxPrice: '',
      bedrooms: ''
    };
    setSearchData(emptySearch);
    setSortBy('newest');
    filterProperties(emptySearch, 'newest');
  };

  if (isLoading) {
    return (
      <div className="rental-listings">
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading properties...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rental-listings">
      <div className="container">
        <div className="page-header">
          <h1>Rental Properties</h1>
          <p>Discover your perfect home from our collection of rental properties</p>
        </div>

        <div className="search-section">
          <SearchForm 
            onSearch={handleSearch} 
            initialData={searchData}
          />
        </div>

        <div className="listings-controls">
          <div className="results-info">
            <span className="results-count">
              {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} found
            </span>
          </div>

          <div className="controls-right">
            <div className="sort-controls">
              <label htmlFor="sort">Sort by:</label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="sort-select"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="bedrooms">Most Bedrooms</option>
              </select>
            </div>

            <button className="clear-filters-btn" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="properties-grid">
            {filteredProperties.map(property => (
              <PropertyCard 
                key={property.id} 
                property={property}
                showActions={false}
              />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <div className="no-results-content">
              <div className="no-results-icon">🏠</div>
              <h3>No Properties Found</h3>
              <p>
                {properties.length === 0 
                  ? "There are no properties listed yet. Check back soon for new listings!"
                  : "No properties match your search criteria. Try adjusting your filters."
                }
              </p>
              {properties.length > 0 && (
                <button className="clear-filters-btn" onClick={clearFilters}>
                  Clear All Filters
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RentalListings;