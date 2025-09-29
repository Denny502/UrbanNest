// Utility functions for localStorage management

export const STORAGE_KEYS = {
  AGENT_PROPERTIES: 'agentProperties',
  AGENT_USER: 'agentUser',
  IS_AUTHENTICATED: 'isAuthenticated'
};

// Get data from localStorage with error handling
export const getFromStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return defaultValue;
  }
};

// Set data to localStorage with error handling
export const setToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error writing to localStorage (${key}):`, error);
    return false;
  }
};

// Remove data from localStorage
export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing from localStorage (${key}):`, error);
    return false;
  }
};

// Clear all app data from localStorage
export const clearAllStorage = () => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
};

// Property-specific utilities
export const getProperties = () => {
  return getFromStorage(STORAGE_KEYS.AGENT_PROPERTIES, []);
};

export const saveProperties = (properties) => {
  return setToStorage(STORAGE_KEYS.AGENT_PROPERTIES, properties);
};

export const addProperty = (property) => {
  const properties = getProperties();
  const newProperty = {
    id: Date.now(),
    ...property,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  const updatedProperties = [...properties, newProperty];
  saveProperties(updatedProperties);
  return newProperty;
};

export const updateProperty = (propertyId, updates) => {
  const properties = getProperties();
  const updatedProperties = properties.map(prop =>
    prop.id === propertyId
      ? {
          ...prop,
          ...updates,
          updatedAt: new Date().toISOString()
        }
      : prop
  );
  saveProperties(updatedProperties);
  return updatedProperties.find(prop => prop.id === propertyId);
};

export const deleteProperty = (propertyId) => {
  const properties = getProperties();
  const updatedProperties = properties.filter(prop => prop.id !== propertyId);
  saveProperties(updatedProperties);
  return updatedProperties;
};

// User authentication utilities
export const getUser = () => {
  return getFromStorage(STORAGE_KEYS.AGENT_USER, null);
};

export const saveUser = (user) => {
  return setToStorage(STORAGE_KEYS.AGENT_USER, user);
};

export const isAuthenticated = () => {
  return getFromStorage(STORAGE_KEYS.IS_AUTHENTICATED, false);
};

export const setAuthenticated = (status) => {
  return setToStorage(STORAGE_KEYS.IS_AUTHENTICATED, status);
};

export const logout = () => {
  removeFromStorage(STORAGE_KEYS.AGENT_USER);
  removeFromStorage(STORAGE_KEYS.IS_AUTHENTICATED);
};

// Sample data generator for development
export const generateSampleData = () => {
  const sampleProperties = [
    {
      id: 1,
      title: "Modern Downtown Apartment",
      description: "Beautiful 2-bedroom apartment in the heart of downtown with stunning city views, modern amenities, and walking distance to restaurants and shopping.",
      price: 2500,
      location: "Downtown Seattle, WA",
      bedrooms: 2,
      bathrooms: 2,
      area: 1200,
      status: "Available",
      agentName: "Sarah Johnson",
      agentEmail: "sarah@renthomes.com",
      agentPhone: "(555) 123-4567",
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
      updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      image: null
    },
    {
      id: 2,
      title: "Cozy Suburban House",
      description: "Charming 3-bedroom house in quiet neighborhood with large backyard, perfect for families. Recently renovated kitchen and updated bathrooms.",
      price: 3200,
      location: "Bellevue, WA",
      bedrooms: 3,
      bathrooms: 2.5,
      area: 1800,
      status: "Available",
      agentName: "Mike Chen",
      agentEmail: "mike@renthomes.com",
      agentPhone: "(555) 987-6543",
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
      updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      image: null
    },
    {
      id: 3,
      title: "Luxury Waterfront Condo",
      description: "Stunning waterfront condominium with panoramic views, high-end finishes, and resort-style amenities including pool and fitness center.",
      price: 4500,
      location: "Kirkland, WA",
      bedrooms: 2,
      bathrooms: 2,
      area: 1400,
      status: "Available",
      agentName: "Emily Rodriguez",
      agentEmail: "emily@renthomes.com",
      agentPhone: "(555) 456-7890",
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      image: null
    },
    {
      id: 4,
      title: "Student-Friendly Studio",
      description: "Affordable studio apartment near university campus. Includes utilities, high-speed internet, and access to laundry facilities. Perfect for students.",
      price: 1200,
      location: "University District, Seattle, WA",
      bedrooms: 1,
      bathrooms: 1,
      area: 500,
      status: "Available",
      agentName: "David Park",
      agentEmail: "david@renthomes.com",
      agentPhone: "(555) 321-0987",
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      image: null
    },
    {
      id: 5,
      title: "Executive Penthouse",
      description: "Luxurious penthouse with private elevator, rooftop terrace, and 360-degree city views. Premium location with concierge services and valet parking.",
      price: 8000,
      location: "Capitol Hill, Seattle, WA",
      bedrooms: 4,
      bathrooms: 3.5,
      area: 2800,
      status: "Pending",
      agentName: "Lisa Thompson",
      agentEmail: "lisa@renthomes.com",
      agentPhone: "(555) 654-3210",
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      image: null
    }
  ];

  // Only add sample data if no properties exist
  const existingProperties = getProperties();
  if (existingProperties.length === 0) {
    saveProperties(sampleProperties);
    console.log('Sample property data added to localStorage');
    return sampleProperties;
  }
  
  return existingProperties;
};