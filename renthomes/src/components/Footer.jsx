import React, { useState } from 'react'
import SignupPopup from './SignupPopup.jsx'

export default function Footer() {
  const [open, setOpen] = useState(false)
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <h3>Grow with RentHomes</h3>
          <p>Agents and landlords: list your properties and reach thousands of renters.</p>
        </div>
        <button className="button" onClick={() => setOpen(true)}>Become an Agent</button>
      </div>
      {open && <SignupPopup onClose={() => setOpen(false)} />}
      <div className="footer-bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} RentHomes</p>
        </div>
      </div>
    </footer>
  )
}

