import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi, userApi } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await authApi.login(formData);
      await login(response.data.token);
      
      // Fetch user data to determine role-based redirect
      try {
        const userResponse = await userApi.getProfile();
        const userData = userResponse.data;
        
        if (userData.role === 'Student') {
          navigate('/student');
        } else if (userData.role === 'Startup') {
          navigate('/startup');
        } else if (userData.role === 'Admin') {
          navigate('/admin');
        } else {
          navigate('/feed');
        }
      } catch (userErr) {
        // Fallback to feed if user fetch fails
        navigate('/feed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    }
  };

  return (
    <div style={{ 
      maxWidth: '400px', 
      margin: 'clamp(2rem, 5vw, 4rem) auto',
      padding: '0 1rem'
    }}>
      <div className="glass-panel" style={{ 
        padding: 'clamp(1.5rem, 4vw, 2rem)' 
      }}>
        <h2 style={{ 
          textAlign: 'center', 
          marginBottom: '2rem',
          fontSize: 'clamp(1.3rem, 4vw, 1.8rem)'
        }}>
          Welcome Back
        </h2>
        {error && (
          <div style={{ 
            background: 'rgba(239, 68, 68, 0.2)', 
            color: '#fca5a5', 
            padding: '0.75rem', 
            borderRadius: '0.5rem', 
            marginBottom: '1rem', 
            textAlign: 'center',
            fontSize: 'clamp(0.9rem, 2vw, 1rem)'
          }}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>Email Address</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
              style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}
            />
          </div>
          
          <div className="input-group">
            <label style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>Password</label>
            <input 
              type="password" 
              name="password" 
              value={formData.password} 
              onChange={handleChange} 
              required 
              style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ 
              width: '100%', 
              marginTop: '1rem',
              fontSize: 'clamp(0.9rem, 2vw, 1rem)',
              padding: 'clamp(0.75rem, 2vw, 1rem)'
            }}
          >
            Login
          </button>
        </form>
        
        <p style={{ 
          textAlign: 'center', 
          marginTop: '1.5rem', 
          color: 'var(--text-muted)',
          fontSize: 'clamp(0.9rem, 2vw, 1rem)'
        }}>
          Don't have an account? <Link to="/register" style={{ fontWeight: 'bold' }}>Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
