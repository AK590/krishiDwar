import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="logo-icon">🌿</span>
            <span className="logo-text">Kheti<span className="accent">Dwar</span></span>
          </Link>
          <p className="footer-desc">
            Simplifying farming for a digital India. Empowering farmers with AI-driven insights, marketplace access, and direct selling solutions.
          </p>
        </div>

        <div className="footer-links-grid">
          <div className="footer-col">
            <h4 className="footer-title">Platform</h4>
            <ul className="footer-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><Link to="/login">Login / Register</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">Services</h4>
            <ul className="footer-list">
              <li><Link to="/dashboard">Crop Prediction</Link></li>
              <li><Link to="/dashboard">AI Health Diagnosis</Link></li>
              <li><Link to="/dashboard">Direct Trade</Link></li>
              <li><Link to="/dashboard">Govt Schemes</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">Contact</h4>
            <ul className="footer-list">
              <li className="contact-item">✉️ support@khetidwar.gov.in</li>
              <li className="contact-item">📞 +91 1800-123-4567</li>
              <li className="contact-item">📍 Krishi Bhavan, New Delhi</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="copyright">&copy; {currentYear} KhetiDwar. All rights reserved. Designed for digital farmer empowerment.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
