import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import PropertyForm from '../components/PropertyForm';
import './AgentDashboard.css';

const AgentDashboard = ({ user }) => {
  const [properties, setProperties] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [editingProperty, setEditingProperty] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  useEffect(() => {
    loadProperties();
  }, []);

  const loadProperties = () => {
    const storedProperties = JSON.parse(localStorage.getItem('agentProperties') || '[]');
    setProperties(storedProperties);
  };

  const handleAddProperty = (propertyData) => {
    const newProperty = {
      id: Date.now(),
      ...propertyData,
      agentName: user.name,
      agentEmail: user.email,
      agentPhone: user.phone,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updatedProperties = [...properties, newProperty];
    setProperties(updatedProperties);
    localStorage.setItem('agentProperties', JSON.stringify(updatedProperties));
    setActiveTab('properties');
  };

  const handleEditProperty = (property) => {
    setEditingProperty(property);
    setActiveTab('add-property');
  };

  const handleUpdateProperty = (propertyData) => {
    const updatedProperties = properties.map(prop =>
      prop.id === editingProperty.id
        ? {
            ...prop,
            ...propertyData,
            updatedAt: new Date().toISOString()
          }
        : prop
    );

    setProperties(updatedProperties);
    localStorage.setItem('agentProperties', JSON.stringify(updatedProperties));
    setEditingProperty(null);
    setActiveTab('properties');
  };

  const handleDeleteProperty = (propertyId) => {
    setShowDeleteConfirm(propertyId);
  };

  const confirmDelete = () => {
    const updatedProperties = properties.filter(prop => prop.id !== showDeleteConfirm);
    setProperties(updatedProperties);
    localStorage.setItem('agentProperties', JSON.stringify(updatedProperties));
    setShowDeleteConfirm(null);
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(null);
  };

  const calculateStats = () => {
    const totalProperties = properties.length;
    const totalValue = properties.reduce((sum, prop) => sum + prop.price, 0);
    const avgPrice = totalProperties > 0 ? totalValue / totalProperties : 0;
    const availableProperties = properties.filter(prop => prop.status !== 'Rented').length;

    return {
      totalProperties,
      totalValue,
      avgPrice,
      availableProperties
    };
  };

  const stats = calculateStats();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="agent-dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div className="welcome-section">
            <h1>Welcome back, {user.name}!</h1>
            <p>Manage your property listings and track your performance</p>
          </div>
          <div className="header-actions">
            <Link to="/rentals" className="view-listings-btn">
              View Public Listings
            </Link>
          </div>
        </div>

        <div className="dashboard-tabs">
          <button
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button
            className={`tab-btn ${activeTab === 'properties' ? 'active' : ''}`}
            onClick={() => setActiveTab('properties')}
          >
            My Properties ({properties.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'add-property' ? 'active' : ''}`}
            onClick={() => {
              setEditingProperty(null);
              setActiveTab('add-property');
            }}
          >
            Add Property
          </button>
        </div>

        <div className="dashboard-content">
          {activeTab === 'overview' && (
            <div className="overview-tab">
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">🏠</div>
                  <div className="stat-content">
                    <div className="stat-number">{stats.totalProperties}</div>
                    <div className="stat-label">Total Properties</div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">💰</div>
                  <div className="stat-content">
                    <div className="stat-number">{formatCurrency(stats.totalValue)}</div>
                    <div className="stat-label">Total Value</div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">📊</div>
                  <div className="stat-content">
                    <div className="stat-number">{formatCurrency(stats.avgPrice)}</div>
                    <div className="stat-label">Average Price</div>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">✅</div>
                  <div className="stat-content">
                    <div className="stat-number">{stats.availableProperties}</div>
                    <div className="stat-label">Available</div>
                  </div>
                </div>
              </div>

              <div className="recent-properties">
                <div className="section-header">
                  <h3>Recent Properties</h3>
                  <button
                    className="view-all-btn"
                    onClick={() => setActiveTab('properties')}
                  >
                    View All
                  </button>
                </div>

                {properties.length > 0 ? (
                  <div className="properties-preview">
                    {properties.slice(0, 3).map(property => (
                      <PropertyCard
                        key={property.id}
                        property={property}
                        showActions={true}
                        onEdit={handleEditProperty}
                        onDelete={handleDeleteProperty}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">🏠</div>
                    <h4>No Properties Yet</h4>
                    <p>Start by adding your first property listing</p>
                    <button
                      className="add-first-property-btn"
                      onClick={() => setActiveTab('add-property')}
                    >
                      Add Your First Property
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'properties' && (
            <div className="properties-tab">
              <div className="properties-header">
                <h3>My Properties ({properties.length})</h3>
                <button
                  className="add-property-btn"
                  onClick={() => setActiveTab('add-property')}
                >
                  + Add Property
                </button>
              </div>

              {properties.length > 0 ? (
                <div className="properties-grid">
                  {properties.map(property => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      showActions={true}
                      onEdit={handleEditProperty}
                      onDelete={handleDeleteProperty}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">🏠</div>
                  <h4>No Properties Listed</h4>
                  <p>You haven't added any properties yet. Start building your portfolio!</p>
                  <button
                    className="add-first-property-btn"
                    onClick={() => setActiveTab('add-property')}
                  >
                    Add Your First Property
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'add-property' && (
            <div className="add-property-tab">
              <h3>{editingProperty ? 'Edit Property' : 'Add New Property'}</h3>
              <PropertyForm
                property={editingProperty}
                onSubmit={editingProperty ? handleUpdateProperty : handleAddProperty}
                onCancel={() => {
                  setEditingProperty(null);
                  setActiveTab(properties.length > 0 ? 'properties' : 'overview');
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="modal-overlay">
          <div className="delete-modal">
            <h3>Delete Property</h3>
            <p>Are you sure you want to delete this property? This action cannot be undone.</p>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={cancelDelete}>
                Cancel
              </button>
              <button className="delete-btn" onClick={confirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgentDashboard;