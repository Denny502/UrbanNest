import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Components
import Header from './components/Header';
import Home from './pages/Home';
import RentalListings from './pages/RentalListings';
import AgentDashboard from './pages/AgentDashboard';
import Footer from './components/Footer';
import SignupPopup from './components/SignupPopup';
import ErrorBoundary from './components/ErrorBoundary';

// Utils
import { generateSampleData } from './utils/localStorage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showSignupPopup, setShowSignupPopup] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Initialize sample data on first load
    generateSampleData();
    
    // Check if user is authenticated on app load
    const authStatus = localStorage.getItem('isAuthenticated');
    const userData = localStorage.getItem('agentUser');
    
    if (authStatus === 'true' && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogin = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('agentUser', JSON.stringify(userData));
    setShowSignupPopup(false);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('agentUser');
  };

  return (
    <ErrorBoundary>
      <Router>
        <div className="App">
          <Header 
            isAuthenticated={isAuthenticated}
            user={user}
            onLogout={handleLogout}
          />
          
          <main className="main-content">
            <ErrorBoundary>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/rentals" element={<RentalListings />} />
                <Route 
                  path="/agent-dashboard" 
                  element={
                    isAuthenticated ? 
                    <AgentDashboard user={user} /> : 
                    <Navigate to="/" replace />
                  } 
                />
                <Route path="/about" element={<div className="page-placeholder">About Page</div>} />
                <Route path="/contact" element={<div className="page-placeholder">Contact Page</div>} />
                <Route path="/support" element={<div className="page-placeholder">Support Page</div>} />
                <Route path="/location" element={<div className="page-placeholder">Location Page</div>} />
              </Routes>
            </ErrorBoundary>
          </main>

          <Footer onShowSignup={() => setShowSignupPopup(true)} />

          {showSignupPopup && (
            <ErrorBoundary>
              <SignupPopup
                onClose={() => setShowSignupPopup(false)}
                onLogin={handleLogin}
              />
            </ErrorBoundary>
          )}
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;