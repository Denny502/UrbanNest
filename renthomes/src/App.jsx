import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import RentalListings from './pages/RentalListings.jsx'
import AgentDashboard from './pages/AgentDashboard.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Support from './pages/Support.jsx'
import Location from './pages/Location.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'

export default function App() {
  return (
    <AuthProvider>
      <div className="app-container">
        <ErrorBoundary>
          <Header />
          <main role="main" className="main-content" id="main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/rentals" element={<RentalListings />} />
              <Route
                path="/agent-dashboard"
                element={
                  <ProtectedRoute>
                    <AgentDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/support" element={<Support />} />
              <Route path="/location" element={<Location />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </ErrorBoundary>
      </div>
    </AuthProvider>
  )
}

