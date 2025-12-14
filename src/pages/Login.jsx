import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { authApi, userApi } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { Mail, CheckCircle, X } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: searchParams.get('email') || '',
    password: ''
  });
  const [error, setError] = useState('');
  const [registrationSuccess, setRegistrationSuccess] = useState(null);

  useEffect(() => {
    // Check if user just registered
    const regSuccess = localStorage.getItem('registrationSuccess');
    if (regSuccess) {
      try {
        const data = JSON.parse(regSuccess);
        setRegistrationSuccess(data);
        localStorage.removeItem('registrationSuccess');
      } catch (err) {
        // Invalid JSON, ignore
      }
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Login form submitted', formData);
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
        {registrationSuccess && (
          <div style={{ 
            background: 'rgba(245, 201, 88, 0.1)', 
            border: '1px solid rgba(245, 201, 88, 0.3)',
            color: 'var(--text-main)', 
            padding: '1rem', 
            borderRadius: '0.5rem', 
            marginBottom: '1rem',
            position: 'relative',
            fontSize: 'clamp(0.9rem, 2vw, 1rem)'
          }}>
            <button
              onClick={() => setRegistrationSuccess(null)}
              style={{
                position: 'absolute',
                top: '0.5rem',
                right: '0.5rem',
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '0.25rem'
              }}
            >
              <X size={18} />
            </button>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <Mail size={20} color="var(--primary)" style={{ flexShrink: 0, marginTop: '0.1rem' }} />
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.5rem', color: 'var(--primary)' }}>
                  Welcome Email Sent!
                </div>
                <div style={{ color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  A welcome email has been sent to <strong>{registrationSuccess.email}</strong>. 
                  Please check your inbox and click the verification link to verify your email address.
                </div>
                {registrationSuccess.role === 'Student' && (
                  <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(245, 201, 88, 0.2)' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <strong>Next steps:</strong>
                      <ul style={{ margin: '0.5rem 0 0 1.25rem', padding: 0 }}>
                        <li>Complete your profile with skills and experience</li>
                        <li>Discover startup opportunities</li>
                        <li>Connect with innovative companies</li>
                      </ul>
                    </div>
                  </div>
                )}
                {registrationSuccess.role === 'Startup' && (
                  <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(245, 201, 88, 0.2)' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <strong>Next steps:</strong>
                      <ul style={{ margin: '0.5rem 0 0 1.25rem', padding: 0 }}>
                        <li>Showcase your company and journey</li>
                        <li>Connect with talented students</li>
                        <li>Post opportunities and updates</li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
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
