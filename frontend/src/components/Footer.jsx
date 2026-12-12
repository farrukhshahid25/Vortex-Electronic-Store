import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-section">
          <h2>VORTEX</h2>
          <p>
            Your online store for quality electronics
            and everyday accessories.
          </p>
        </div>

        <div className="footer-section">
          <h2>Quick Links</h2>

          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/track">Track My Order</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-section">
          <h2>Customer Support</h2>
          <p>Need help with your order?</p>
          <Link to="/contact">Contact our team</Link>
          <p>Lahore, Pakistan</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Vortex. All Rights Reserved.</p>
      </div>

    </footer>
  )
}

export default Footer