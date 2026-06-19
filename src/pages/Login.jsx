import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, Button } from '../components/ui';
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
          <Button 
            variant={loginMethod === 'phone' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => { setLoginMethod('phone'); setOtpSent(false); }}
          >
            📱 Mobile Number
          </Button>
          <Button 
            variant={loginMethod === 'email' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setLoginMethod('email')}
          >
            ✉️ Email Address
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {loginMethod === 'phone' ? (
            <>
              <Input 
                id="phone"
                label="Phone Number"
                type="tel"
                placeholder="Enter 10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required={true}
                helperText="Use any 10 digits to test OTP"
              />
              {otpSent && (
                <Input 
                  id="otp"
                  label="Enter 6-Digit OTP (Use: 123456)"
                  type="text"
                  placeholder="Enter 6-digit OTP code"
                  required={true}
                />
              )}
            </>
          ) : (
            <>
              <Input 
                id="email"
                label="Email Address"
                type="email"
                placeholder="farmer@khetidwar.gov.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required={true}
              />
              <Input 
                id="password"
                label="Password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required={true}
              />
            </>
          )}

          <Button type="submit" variant="primary" className="login-submit-btn">
            {loginMethod === 'phone' ? (otpSent ? 'Verify & Login' : 'Send OTP') : 'Sign In'}
          </Button>
        </form>

        <div className="login-footer-links">
          <p>Don't have an account? <a href="#">Register as Farmer / Buyer</a></p>
          <a href="#" className="forgot-pass">Forgot password?</a>
        </div>
      </div>
    </div>
  );
}
