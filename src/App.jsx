import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import UIDemo from './pages/UIDemo'; // New UI Demo Page

function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('dark');

  // Load user and theme preference on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('khetidwar_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const savedTheme = localStorage.getItem('khetidwar_theme') || 'dark';
    setTheme(savedTheme);
    if (savedTheme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, []);

  const handleLogin = (userData) => {
    localStorage.setItem('khetidwar_user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('khetidwar_user');
    setUser(null);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('khetidwar_theme', newTheme);
    if (newTheme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  };

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} theme={theme} onToggleTheme={toggleTheme} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard user={user} />} />
          <Route path="/login" element={<Login onLogin={handleLogin} user={user} />} />
          <Route path="/ui-demo" element={<UIDemo />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
