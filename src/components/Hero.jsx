import React from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/khetidwar_hero.png';
import './Hero.css';

export default function Hero() {
  return (
    <header className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-tag">🌾 Empowering Indian Agriculture</div>
          <h1 className="hero-title">
            Smart Farming Made <span className="gradient-text">Simpler</span> & More Profitable
          </h1>
          <p className="hero-description">
            KhetiDwar connects farmers directly to smart tools and buyers. Find the best crops to grow, diagnose plant health instantly, access government schemes, and sell your harvest with zero middlemen.
          </p>
          <div className="hero-buttons">
            <Link to="/dashboard" className="btn btn-primary">
              Launch Dashboard <span className="btn-arrow">→</span>
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Learn Our Mission
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">10k+</span>
              <span className="stat-label">Active Farmers</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">98%</span>
              <span className="stat-label">Accuracy in AI Diagnosis</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">1.5x</span>
              <span className="stat-label">Average Profit Boost</span>
            </div>
          </div>
        </div>
        <div className="hero-image-container">
          <div className="hero-image-bg"></div>
          <img src={heroImg} alt="KhetiDwar Smart Farming Illustration" className="hero-image" />
        </div>
      </div>
    </header>
  );
}
