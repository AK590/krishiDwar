import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Pages.css';

export default function Login({ onLogin, user }) {
  const [loginMethod, setLoginMethod] = useState('phone'); // 'phone' or 'email'
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const navigate = useNavigate();

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loginMethod === 'phone') {
      if (!otpSent) {
        setOtpSent(true);
        alert('Mock OTP sent to: +91 ' + phone + '\nEnter 123456 to verify!');
      } else {
        onLogin({
          name: 'Aryan Kukreti',
          phone: phone,
          role: 'Farmer',
          district: 'Pauri Garhwal',
          state: 'Uttarakhand'
        });
        navigate('/dashboard');
      }
    } else {
      onLogin({
        name: 'Aryan Kukreti',
        email: email,
        role: 'Farmer',
        district: 'Pauri Garhwal',
        state: 'Uttarakhand'
      });
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-page-wrapper page-wrapper animate-fade-in">
      <div className="login-card">
        <div className="login-header">
          <h2>Welcome back to KhetiDwar</h2>
          <p>Login to manage your farm and trade crops directly.</p>
        </div>

        <div className="login-tabs">
          <button 
            type="button"
            className={`tab-btn ${loginMethod === 'phone' ? 'active' : ''}`}
            onClick={() => { setLoginMethod('phone'); setOtpSent(false); }}
          >
            📱 Mobile Number
          </button>
          <button 
            type="button"
            className={`tab-btn ${loginMethod === 'email' ? 'active' : ''}`}
            onClick={() => setLoginMethod('email')}
          >
            ✉️ Email Address
          </button>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {loginMethod === 'phone' ? (
            <>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  placeholder="Enter 10-digit mobile number" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  pattern="[0-9]{10}"
                  required 
                />
              </div>
              {otpSent && (
                <div className="form-group animate-fade-in">
                  <label htmlFor="otp">Enter 6-Digit OTP (Use: 123456)</label>
                  <input 
                    type="text" 
                    id="otp" 
                    placeholder="Enter 6-digit OTP code" 
                    maxLength="6"
                    required 
                  />
                </div>
              )}
            </>
          ) : (
            <>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="farmer@khetidwar.gov.in" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input 
                  type="password" 
                  id="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
            </>
          )}

          <button type="submit" className="login-submit-btn">
            {loginMethod === 'phone' ? (otpSent ? 'Verify & Login' : 'Send OTP') : 'Sign In'}
          </button>
        </form>

        <div className="login-footer-links">
          <p>Don't have an account? <a href="#">Register as Farmer / Buyer</a></p>
          <a href="#" className="forgot-pass">Forgot password?</a>
        </div>
      </div>
    </div>
  );
}
