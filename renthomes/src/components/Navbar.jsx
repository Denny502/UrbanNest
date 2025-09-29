import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const location = useLocation()
  const { isAuthenticated, logout } = useAuth()

  return (
    <nav className="navbar" aria-label="Main Navigation">
      <ul>
        <li className={location.pathname === '/' ? 'active' : ''}><Link to="/">Home</Link></li>
        <li className={location.pathname.startsWith('/rentals') ? 'active' : ''}><Link to="/rentals">Rentals</Link></li>
        <li className={location.pathname.startsWith('/about') ? 'active' : ''}><Link to="/about">About</Link></li>
        <li className={location.pathname.startsWith('/contact') ? 'active' : ''}><Link to="/contact">Contact</Link></li>
        <li className={location.pathname.startsWith('/support') ? 'active' : ''}><Link to="/support">Support</Link></li>
        <li className={location.pathname.startsWith('/location') ? 'active' : ''}><Link to="/location">Location</Link></li>
        {isAuthenticated ? (
          <>
            <li className={location.pathname.startsWith('/agent-dashboard') ? 'active' : ''}><Link to="/agent-dashboard">Dashboard</Link></li>
            <li><button className="link-button" onClick={logout}>Logout</button></li>
          </>
        ) : null}
      </ul>
    </nav>
  )
}

