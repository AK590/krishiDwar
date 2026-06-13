import React, { useState } from 'react';
import './Pages.css';

export default function Dashboard({ user }) {
  // Crop prediction states
  const [soilN, setSoilN] = useState(50);
  const [soilP, setSoilP] = useState(40);
  const [soilK, setSoilK] = useState(40);
  const [predictedCrop, setPredictedCrop] = useState('');

  // AI Plant scan states
  const [scanCrop, setScanCrop] = useState('Tomato');
  const [scanState, setScanState] = useState('idle'); // 'idle' | 'scanning' | 'done'
  const [scanProgress, setScanProgress] = useState(0);
  const [scanResult, setScanResult] = useState(null);

  const handlePredict = (e) => {
    e.preventDefault();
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

  const handleScan = (e) => {
    e.preventDefault();
    setScanState('scanning');
    setScanProgress(0);
    setScanResult(null);

    let current = 0;
    const interval = setInterval(() => {
      current += 5;
      setScanProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setScanState('done');
        if (scanCrop === 'Tomato') {
          setScanResult({
            disease: 'Early Blight (Alternaria solani)',
            severity: 'Medium',
            remedy: 'Apply organic copper-based fungicide. Prune the lowest leaves to increase aeration, and avoid overhead watering.'
          });
        } else if (scanCrop === 'Potato') {
          setScanResult({
            disease: 'Late Blight (Phytophthora infestans)',
            severity: 'High',
            remedy: 'Urgently harvest early spuds. Dispose of affected foliage (do not compost). Apply metalaxyl-based organic sprays.'
          });
        } else {
          setScanResult({
            disease: 'Healthy Leaf Detected',
            severity: 'None',
            remedy: 'No disease detected. Continue normal irrigation cycles and maintain a balanced organic NPK fertilization schedule.'
          });
        }
      }
    }, 100);
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">
          {user ? `${user.name}'s Console` : 'Farmer\'s Dashboard'}
        </h1>
        <p className="page-subtitle">
          {user 
            ? `Active Farm location: ${user.district}, ${user.state}. Role: ${user.role}` 
            : 'Manage crop predictions, health updates, and marketplace metrics.'}
        </p>
      </div>

      <div className="dashboard-grid">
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
          <div className="metric-value">
            {scanResult ? (scanResult.severity === 'None' ? 'Healthy' : 'Disease Found') : 'Healthy'}
            <span className="sub-unit"> ({scanCrop} Leaf)</span>
          </div>
          <p>Scan completed just now. See details below.</p>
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
        {/* Left column panels */}
        <div className="dashboard-column">
          {/* NPK Form */}
          <section className="dashboard-panel crop-predictor">
            <h2>Predict Best Crop (NPK Analyzer)</h2>
            <p className="panel-desc">Enter soil nitrogen, phosphorus, and potassium levels to identify matching crops.</p>
            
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

          {/* AI Leaf Scan Panel */}
          <section className="dashboard-panel scan-panel">
            <h2>AI Plant Health Diagnosis</h2>
            <p className="panel-desc">Select a crop type and upload/simulate a leaf capture to diagnose plant health instantly.</p>

            <form onSubmit={handleScan} className="form-grid">
              <div className="form-group">
                <label htmlFor="crop-select">Select Crop Type</label>
                <select 
                  id="crop-select" 
                  value={scanCrop} 
                  onChange={(e) => setScanCrop(e.target.value)}
                  className="crop-select-dropdown"
                >
                  <option value="Tomato">Tomato</option>
                  <option value="Potato">Potato</option>
                  <option value="Wheat">Wheat (Healthy)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Leaf Image Capture</label>
                <div className="file-upload-box" onClick={handleScan}>
                  <div className="upload-icon">📸</div>
                  {scanState === 'idle' && <p>Click here to simulate Leaf Camera scan</p>}
                  {scanState === 'scanning' && <span className="scanning-pulse">Scanning Leaf Matrix... {scanProgress}%</span>}
                  {scanState === 'done' && <p style={{ color: '#10b981' }}>Leaf Image Captured & Processed ✓</p>}
                </div>
              </div>

              {scanState === 'scanning' && (
                <div className="scan-progress-bar">
                  <div className="scan-progress-inner" style={{ width: `${scanProgress}%` }}></div>
                </div>
              )}
            </form>

            {scanState === 'done' && scanResult && (
              <div className="scan-result-card animate-fade-in">
                <div className="scan-result-header">
                  <span className="scan-result-title">{scanResult.disease}</span>
                  <span className={`scan-result-severity ${scanResult.severity.toLowerCase()}`}>
                    Severity: {scanResult.severity}
                  </span>
                </div>
                <div className="scan-result-remedy">
                  <strong>Recommended Remedy:</strong> {scanResult.remedy}
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right column panels (Schemes) */}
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
