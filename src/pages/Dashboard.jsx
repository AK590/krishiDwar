import React, { useState } from 'react';
import './Pages.css';

export default function Dashboard() {
  const [soilN, setSoilN] = useState(50);
  const [soilP, setSoilP] = useState(40);
  const [soilK, setSoilK] = useState(40);
  const [predictedCrop, setPredictedCrop] = useState('');

  const handlePredict = (e) => {
    e.preventDefault();
    // Simple mock prediction logic based on ratios
    if (soilN > 70 && soilP > 50) {
      setPredictedCrop('Rice / Cotton');
    } else if (soilN < 30 && soilK > 60) {
      setPredictedCrop('Potato / Ginger');
    } else if (soilP > 60 && soilK > 50) {
      setPredictedCrop('Wheat / Maize');
    } else {
      setPredictedCrop('Millets / Pulses');
    }
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Farmer's Dashboard</h1>
        <p className="page-subtitle">Manage crop predictions, health updates, and marketplace metrics.</p>
      </div>

      <div className="dashboard-grid">
        {/* Metric Cards */}
        <div className="metric-card">
          <div className="metric-header">
            <span>Market Price Index</span>
            <span className="metric-trend up">▲ 4.2%</span>
          </div>
          <h3>Wheat (Mandi Rate)</h3>
          <div className="metric-value">₹2,450 <span className="unit">/ quintal</span></div>
          <p>Highest price in your district today.</p>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span>AI Plant Diagnosis</span>
            <span className="metric-status success">Active</span>
          </div>
          <h3>Recent Scan Results</h3>
          <div className="metric-value">Healthy <span className="sub-unit">(Tomato Leaf)</span></div>
          <p>Scan completed on 12th June. No action needed.</p>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span>Direct Marketplace</span>
            <span className="metric-status warning">2 Offers</span>
          </div>
          <h3>Active Grain Bids</h3>
          <div className="metric-value">15 Tons <span className="sub-unit">Pending Sale</span></div>
          <p>Highest bid: ₹2,550/quintal from Reliance Retail.</p>
        </div>
      </div>

      <div className="dashboard-sections">
        {/* Prediction Form */}
        <section className="dashboard-panel crop-predictor">
          <h2>Predict Best Crop (NPK Analyzer)</h2>
          <p className="panel-desc">Enter your soil nitrogen, phosphorus, and potassium levels to identify the best crop matches.</p>
          
          <form onSubmit={handlePredict} className="form-grid">
            <div className="form-group">
              <label>Nitrogen (N) - {soilN} mg/kg</label>
              <input type="range" min="0" max="140" value={soilN} onChange={(e) => setSoilN(Number(e.target.value))} />
            </div>
            <div className="form-group">
              <label>Phosphorus (P) - {soilP} mg/kg</label>
              <input type="range" min="0" max="140" value={soilP} onChange={(e) => setSoilP(Number(e.target.value))} />
            </div>
            <div className="form-group">
              <label>Potassium (K) - {soilK} mg/kg</label>
              <input type="range" min="0" max="140" value={soilK} onChange={(e) => setSoilK(Number(e.target.value))} />
            </div>
            
            <button type="submit" className="predict-btn">Predict Crop</button>
          </form>

          {predictedCrop && (
            <div className="prediction-result animate-fade-in">
              <span>Best Suited Crop:</span>
              <strong>🌾 {predictedCrop}</strong>
            </div>
          )}
        </section>

        {/* Schemes Panel */}
        <section className="dashboard-panel active-schemes">
          <h2>Recommended Government Schemes</h2>
          <p className="panel-desc">Available subsidies matching your profile.</p>
          <div className="scheme-list">
            <div className="scheme-item">
              <h4>PM Kisan Samman Nidhi</h4>
              <p>Direct benefit transfer of ₹6,000 per year to small landholding farmers.</p>
              <span className="scheme-badge applied">Applied</span>
            </div>
            <div className="scheme-item">
              <h4>Subsidized Micro-Irrigation Scheme</h4>
              <p>Up to 80% subsidy for installing drip and sprinkler irrigation systems.</p>
              <span className="scheme-badge eligible">Eligible</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
