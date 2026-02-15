import React from 'react'

export default function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-section">
          <h3>GlamGlow Beauty</h3>
          <p>Premium makeup products for every skin tone and occasion.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#products">Shop</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#home">Home</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>Email: info@glamglow.com</p>
          <p>Phone: +1 (555) 123-4567</p>
          <p>Address: 123 Beauty Lane, NYC 10001</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 GlamGlow Beauty. All Rights Reserved.</p>
      </div>
    </footer>
  )
}
