import React from 'react';
import './Pages.css';

export default function About() {
  return (
    <div className="page-wrapper animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">About Kheti<span className="accent">Dwar</span></h1>
        <p className="page-subtitle">Bridging the gap between traditional farming and modern technology.</p>
      </div>

      <div className="about-content">
        <section className="about-card">
          <h2>Our Mission</h2>
          <p>
            KhetiDwar is dedicated to transforming Indian agriculture by equipping farmers with scientific data, direct marketplace access, and AI-driven crop diagnostics. We believe that by removing traditional system inefficiencies and middlemen, farmers can secure fair pricing and lead India towards self-sufficiency.
          </p>
        </section>

        <section className="about-grid">
          <div className="about-item">
            <div className="about-icon">🌱</div>
            <h3>Eco-Friendly Growth</h3>
            <p>We promote sustainable agriculture practices and soil-friendly fertilizers to ensure long-term soil health and high-yield harvests.</p>
          </div>
          <div className="about-item">
            <div className="about-icon">💻</div>
            <h3>Accessible Technology</h3>
            <p>Our tools are built for simplicity, offering localized language support and easy navigability for farmers of all tech-savviness levels.</p>
          </div>
          <div className="about-item">
            <div className="about-icon">📈</div>
            <h3>Financial Empowerment</h3>
            <p>By connecting farmers directly to retail and wholesale buyers, we ensure they retain maximum margins for their labor.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
