import React, { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { authApi } from '../api/endpoints';

const Register = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    name: '',
    email: searchParams.get('email') || '',
    password: '',
    role: 'Student', // Default to Student
    companyName: '',
    website: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Register form submitted', formData);
    try {
      // Prepare payload based on role
      let payload;
      
      if (formData.role === 'Student') {
        // For students, send only: name, email, password, role
        payload = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role
        };
      } else {
        // For startups, include companyName and website
        payload = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
          companyName: formData.companyName,
          website: formData.website
        };
      }
      
      await authApi.register(payload);
      
      // If user came from invitation (has email param), store it for later
      const emailParam = searchParams.get('email');
      if (emailParam) {
        // Store email in localStorage to show message on login page
        localStorage.setItem('invitationEmail', emailParam);
      }
      
      // Store registration success message
      localStorage.setItem('registrationSuccess', JSON.stringify({
        email: formData.email,
        role: formData.role
      }));
      
      navigate('/login');
    } catch (err) {
      const errorData = err.response?.data || {};
      const errorCode = errorData.code;
      let errorMessage = errorData.message || errorData.error || 'Registration failed';
      
      // Show more detailed error messages based on status and error codes
      if (err.response?.status === 400) {
        if (errorCode === 'VALIDATION_ERROR') {
          errorMessage = errorData.message || 'Invalid registration data. Please check all fields and try again.';
        } else if (errorCode === 'MISSING_FIELDS') {
          errorMessage = errorData.message || 'Required fields are missing. Please fill in all required information.';
        } else {
          errorMessage = errorMessage || 'Invalid registration data. Please check all fields and try again.';
        }
      } else if (err.response?.status === 409) {
        errorMessage = errorMessage || 'An account with this email already exists. Please login instead.';
      } else if (err.response?.status === 500) {
        errorMessage = 'Server error during registration. This may indicate an issue with profile or team creation. Please contact support.';
      } else {
        errorMessage = errorMessage || 'Registration failed. Please try again later.';
      }
      
      // Add suggestion if available
      if (errorData.suggestion) {
        errorMessage += `\n\n${errorData.suggestion}`;
      }
      
      setError(errorMessage);
    }
  };

  return (
    <div style={{ 
      maxWidth: '500px', 
      margin: 'clamp(1rem, 3vw, 2rem) auto',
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
          Create Account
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
            <label style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>Full Name</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              required 
              placeholder="John Doe"
              style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}
            />
          </div>
          
          <div className="input-group">
            <label style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>Email Address</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
              placeholder="john@example.com"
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
              placeholder="••••••••"
              style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}
            />
          </div>
          
          <div className="input-group">
            <label style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>I am a...</label>
            <select 
              name="role" 
              value={formData.role} 
              onChange={handleChange}
              style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}
            >
              <option value="Student">Student</option>
              <option value="Startup">Startup Founder</option>
            </select>
          </div>

          {formData.role === 'Startup' && (
            <>
              <div className="input-group">
                <label style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>Company Name</label>
                <input 
                  type="text" 
                  name="companyName" 
                  value={formData.companyName} 
                  onChange={handleChange} 
                  required={formData.role === 'Startup'}
                  style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}
                />
              </div>
              <div className="input-group">
                <label style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>Website URL</label>
                <input 
                  type="url" 
                  name="website" 
                  value={formData.website} 
                  onChange={handleChange} 
                  required={formData.role === 'Startup'} 
                  placeholder="https://..."
                  style={{ fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}
                />
              </div>
            </>
          )}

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
            Register
          </button>
        </form>
        
        <p style={{ 
          textAlign: 'center', 
          marginTop: '1.5rem', 
          color: 'var(--text-muted)',
          fontSize: 'clamp(0.9rem, 2vw, 1rem)'
        }}>
          Already have an account? <Link to="/login" style={{ fontWeight: 'bold' }}>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
