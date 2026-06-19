import React, { useState } from 'react';
import { Button, Input, Loader, Toast } from '../components/ui';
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

  // Mandi Search state
  const [mandiSearch, setMandiSearch] = useState('');

  // Toast notification state
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('success');

  const mandiRates = [
    { crop: 'Wheat', rate: '2,450', district: 'Dehradun', trend: 'High' },
    { crop: 'Rice (Basmati)', rate: '6,200', district: 'Haridwar', trend: 'Normal' },
    { crop: 'Potato', rate: '1,200', district: 'Almora', trend: 'Low' },
    { crop: 'Maize', rate: '2,150', district: 'Nainital', trend: 'Normal' },
    { crop: 'Onion', rate: '1,800', district: 'Pauri Garhwal', trend: 'High' }
  ];

  const filteredRates = mandiRates.filter(item => 
    item.crop.toLowerCase().includes(mandiSearch.toLowerCase()) ||
    item.district.toLowerCase().includes(mandiSearch.toLowerCase())
  );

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
    setToastType('success');
    setToastMsg('Crop recommendation analyzed successfully!');
  };

  const handleScan = (e) => {
    e.preventDefault();
    if (scanState === 'scanning') return;

    setScanState('scanning');
    setScanProgress(0);
    setScanResult(null);

    let current = 0;
    const interval = setInterval(() => {
      current += 10;
      setScanProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setScanState('done');
        let resultObj = null;
        if (scanCrop === 'Tomato') {
          resultObj = {
            disease: 'Early Blight (Alternaria solani)',
            severity: 'Medium',
            remedy: 'Apply organic copper-based fungicide. Prune the lowest leaves to increase aeration, and avoid overhead watering.'
          };
        } else if (scanCrop === 'Potato') {
          resultObj = {
            disease: 'Late Blight (Phytophthora infestans)',
            severity: 'High',
            remedy: 'Urgently harvest early spuds. Dispose of affected foliage (do not compost). Apply metalaxyl-based organic sprays.'
          };
        } else {
          resultObj = {
            disease: 'Healthy Leaf Detected',
            severity: 'None',
            remedy: 'No disease detected. Continue normal irrigation cycles and maintain a balanced organic NPK fertilization schedule.'
          };
        }
        setScanResult(resultObj);
        setToastType(resultObj.severity === 'None' ? 'success' : resultObj.severity === 'High' ? 'error' : 'warning');
        setToastMsg(`Scan complete: ${resultObj.disease}`);
      }
    }, 150);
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
              
              <Button type="submit" variant="primary" className="predict-btn">Predict Crop</Button>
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
                  disabled={scanState === 'scanning'}
                >
                  <option value="Tomato">Tomato</option>
                  <option value="Potato">Potato</option>
                  <option value="Wheat">Wheat (Healthy)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Leaf Image Capture</label>
                <div 
                  className={`file-upload-box ${scanState === 'scanning' ? 'uploading' : ''}`}
                  onClick={handleScan}
                >
                  {scanState === 'idle' && (
                    <>
                      <div className="upload-icon">📸</div>
                      <p>Click here to simulate Leaf Camera scan</p>
                    </>
                  )}
                  {scanState === 'scanning' && (
                    <div className="scanner-loader-wrapper">
                      <Loader size="md" label={`Scanning leaf... ${scanProgress}%`} />
                    </div>
                  )}
                  {scanState === 'done' && (
                    <>
                      <div className="upload-icon" style={{ color: '#10b981' }}>✓</div>
                      <p style={{ color: '#10b981', fontWeight: 600 }}>Leaf Processed successfully!</p>
                    </>
                  )}
                </div>
              </div>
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

        {/* Right column panels */}
        <div className="dashboard-column">
          {/* Weather Widget */}
          <section className="dashboard-panel weather-panel">
            <div className="weather-header">
              <h2>Local Weather</h2>
              <span className="weather-location">📍 {user ? user.district : 'Pauri Garhwal'}</span>
            </div>
            <div className="weather-stats-grid">
              <div className="weather-stat-box">
                <div className="weather-stat-val">28°C</div>
                <div className="weather-stat-lbl">Temp</div>
              </div>
              <div className="weather-stat-box">
                <div className="weather-stat-val">65%</div>
                <div className="weather-stat-lbl">Humidity</div>
              </div>
              <div className="weather-stat-box">
                <div className="weather-stat-val">38%</div>
                <div className="weather-stat-lbl">Soil Moisture</div>
              </div>
            </div>
            <div className="weather-advice-box">
              ⚠️ <strong>Advice:</strong> Optimal soil moisture for Wheat sowing. Light rain showers expected in 48 hours. Protect harvested grains.
            </div>
          </section>

          {/* Mandi Live Rates */}
          <section className="dashboard-panel mandi-panel">
            <h2>Mandi Rates Live Search</h2>
            <p className="panel-desc">Search current crop prices across Uttarakhand mandis.</p>
            
            <Input 
              id="mandi-search"
              placeholder="Search by crop name or district..."
              value={mandiSearch}
              onChange={(e) => setMandiSearch(e.target.value)}
            />
            
            <div className="mandi-rate-list" style={{ marginTop: '16px' }}>
              {filteredRates.length > 0 ? (
                filteredRates.map((item, index) => (
                  <div key={index} className="mandi-rate-item animate-fade-in">
                    <div className="mandi-crop-info">
                      <span className="mandi-crop-name">{item.crop}</span>
                      <span className="mandi-crop-dist">{item.district} Mandi</span>
                    </div>
                    <div className="mandi-crop-pricing">
                      <span className="mandi-crop-price">₹{item.rate}</span>
                      <span className={`mandi-crop-trend ${item.trend.toLowerCase()}`}>
                        {item.trend === 'High' ? '▲ High' : item.trend === 'Low' ? '▼ Low' : '● Stable'}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '0.9rem', marginTop: '10px' }}>
                  No matching Mandi rates found.
                </p>
              )}
            </div>
          </section>

          {/* Schemes */}
          <section className="dashboard-panel active-schemes">
            <h2>Government Schemes</h2>
            <p className="panel-desc">Subsidies matching your profile.</p>
            <div className="scheme-list">
              <div className="scheme-item">
                <h4>PM Kisan Samman Nidhi</h4>
                <p>Direct benefit transfer of ₹6,000 per year to small landholding farmers.</p>
                <span className="scheme-badge applied">Applied</span>
              </div>
              <div className="scheme-item">
                <h4>Subsidized Micro-Irrigation Scheme</h4>
                <p>Up to 80% subsidy for drip and sprinkler irrigation systems.</p>
                <span className="scheme-badge eligible">Eligible</span>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Render Toast Notifications */}
      {toastMsg && (
        <Toast 
          message={toastMsg} 
          type={toastType} 
          onClose={() => setToastMsg('')} 
        />
      )}
    </div>
  );
}
