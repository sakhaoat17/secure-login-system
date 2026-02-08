import { useState } from 'react';
import { authAPI } from '../services/api';
import { setAuthToken, setUserData } from '../utils/auth';
import './secureLogin.css';

function SecureLogin() {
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
      // API call to login endpoint
      const response = await authAPI.login({
        email: formData.email,
        password: formData.password
      });

      // Store token securely using auth utility
      if (response.token) {
        setAuthToken(response.token);
      }

      // Store user data if provided
      if (response.user) {
        setUserData(response.user);
      }

      setMessage('Login successful!');
      setFormData({ email: '', password: '' });
      
      // Optionally redirect user after successful login
      // window.location.href = '/dashboard';
      
    } catch (error) {
      setMessage(error.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>🔐 Secure Login</h2>
        <p className="subtitle">Please enter your credentials</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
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

          <div className="form-group">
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

          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {message && (
          <div className={`message ${message.includes('successful') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default SecureLogin;