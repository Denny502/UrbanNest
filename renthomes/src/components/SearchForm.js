import React, { useState } from 'react';
import './SearchForm.css';

const SearchForm = ({ onSearch, initialData = {} }) => {
  const [searchData, setSearchData] = useState({
    location: initialData.location || '',
    minPrice: initialData.minPrice || '',
    maxPrice: initialData.maxPrice || '',
    bedrooms: initialData.bedrooms || ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchData);
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <div className="search-fields">
        <div className="search-field">
          <label htmlFor="location">Location</label>
          <input
            type="text"
            id="location"
            name="location"
            value={searchData.location}
            onChange={handleInputChange}
            placeholder="Enter city or area"
            className="search-input"
          />
        </div>

        <div className="search-field">
          <label htmlFor="minPrice">Min Price</label>
          <select
            id="minPrice"
            name="minPrice"
            value={searchData.minPrice}
            onChange={handleInputChange}
            className="search-select"
          >
            <option value="">Any</option>
            <option value="500">$500</option>
            <option value="750">$750</option>
            <option value="1000">$1,000</option>
            <option value="1500">$1,500</option>
            <option value="2000">$2,000</option>
            <option value="2500">$2,500</option>
            <option value="3000">$3,000</option>
          </select>
        </div>

        <div className="search-field">
          <label htmlFor="maxPrice">Max Price</label>
          <select
            id="maxPrice"
            name="maxPrice"
            value={searchData.maxPrice}
            onChange={handleInputChange}
            className="search-select"
          >
            <option value="">Any</option>
            <option value="1000">$1,000</option>
            <option value="1500">$1,500</option>
            <option value="2000">$2,000</option>
            <option value="2500">$2,500</option>
            <option value="3000">$3,000</option>
            <option value="4000">$4,000</option>
            <option value="5000">$5,000+</option>
          </select>
        </div>

        <div className="search-field">
          <label htmlFor="bedrooms">Bedrooms</label>
          <select
            id="bedrooms"
            name="bedrooms"
            value={searchData.bedrooms}
            onChange={handleInputChange}
            className="search-select"
          >
            <option value="">Any</option>
            <option value="1">1 Bedroom</option>
            <option value="2">2 Bedrooms</option>
            <option value="3">3 Bedrooms</option>
            <option value="4">4 Bedrooms</option>
            <option value="5">5+ Bedrooms</option>
          </select>
        </div>

        <button type="submit" className="search-button">
          <span className="search-icon">🔍</span>
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchForm;