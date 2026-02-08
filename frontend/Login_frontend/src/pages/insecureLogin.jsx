import { useState } from 'react';
import { authAPI } from '../services/api';
import './insecureLogin.css';

function InSecureLogin() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    // Simple validation
    if (!formData.email || !formData.password) {
      setMessage('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    try {
      // API call to insecure login endpoint
      const response = await authAPI.login({
        email: formData.email,
        password: formData.password
      });

      // Insecure: Store sensitive data in localStorage without encryption
      if (response.token) {
        localStorage.setItem('authToken', response.token);
        // Insecure: Store password in localStorage (never do this!)
        localStorage.setItem('userPassword', formData.password);
      }

      setMessage('Login successful!');
      setFormData({ email: '', password: '' });
      
    } catch (error) {
      // Insecure: Showing detailed error messages
      setMessage(error.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="insecure-login-container">
      <div className="insecure-login-card">
        <h2>⚠️ Insecure Login</h2>
        <p className="insecure-subtitle">This page demonstrates insecure practices</p>
        
        <form onSubmit={handleSubmit}>
          <div className="insecure-form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="insecure-form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="insecure-submit-btn" disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {message && (
          <div className={`insecure-message ${message.includes('successful') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default InSecureLogin;