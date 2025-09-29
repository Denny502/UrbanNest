import React from 'react'
import { Link } from 'react-router-dom'

export default function AgentHeader() {
  return (
    <div className="agent-header">
      <div className="container">
        <h2>Agent Dashboard</h2>
        <div className="spacer" />
        <Link className="button" to="/rentals">View Rentals</Link>
      </div>
    </div>
  )
}

