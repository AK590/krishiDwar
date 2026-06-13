import React from 'react';
import { Link } from 'react-router-dom';
import './Card.css';

export default function Card({ icon, title, description, linkText, linkTo, tag }) {
  return (
    <div className="feature-card">
      {tag && <span className="card-tag">{tag}</span>}
      <div className="card-icon">{icon}</div>
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
      <Link to={linkTo} className="card-link">
        {linkText} <span className="card-link-arrow">→</span>
      </Link>
    </div>
  );
}
