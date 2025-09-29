import React from 'react'
import Navbar from './Navbar.jsx'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="logo" href="/">RentHomes</a>
        <Navbar />
      </div>
    </header>
  )
}

