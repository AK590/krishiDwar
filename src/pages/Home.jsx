import React from 'react';
import Hero from '../components/Hero';
import Card from '../components/Card';
import './Pages.css';

export default function Home() {
  const services = [
    {
      icon: "🌾",
      title: "Crop Recommendation",
      description: "Find the best crops to grow in your region based on soil quality, humidity, temperature, and local weather patterns.",
      linkText: "Check Suitability",
      linkTo: "/dashboard",
      tag: "Free"
    },
    {
      icon: "🔬",
      title: "AI Plant Health Check",
      description: "Take or upload a photo of your diseased plants to instantly diagnose health issues and get expert pest remedies.",
      linkText: "Start Diagnosis",
      linkTo: "/dashboard",
      tag: "Popular"
    },
    {
      icon: "🏛️",
      title: "Government Schemes",
      description: "Search and discover matching government subsidies, agriculture schemes, and financial aid tailored to your land.",
      linkText: "Find Schemes",
      linkTo: "/dashboard",
      tag: "New"
    },
    {
      icon: "🤝",
      title: "Direct Marketplace",
      description: "Sell your agricultural produce directly to verified wholesalers and retail buyers. Cut out middlemen and earn 15-20% more.",
      linkText: "Visit Mandi",
      linkTo: "/dashboard"
    }
  ];

  return (
    <div className="home-page animate-fade-in">
      <Hero />
      <section className="features-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Our Smart Farming Services</h2>
            <p className="section-subtitle">
              We leverage modern technology and direct marketing to help you increase crop yields and maximize revenue.
            </p>
          </div>
          <div className="features-grid">
            {services.map((service, index) => (
              <Card 
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                linkText={service.linkText}
                linkTo={service.linkTo}
                tag={service.tag}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
