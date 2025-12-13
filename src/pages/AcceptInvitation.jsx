import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { startupApi } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, XCircle, Mail, UserPlus, LogIn, Building2 } from 'lucide-react';

const AcceptInvitation = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null); // 'success', 'error', 'needs-register', 'needs-login'
  const [message, setMessage] = useState('');
  const [companyInfo, setCompanyInfo] = useState(null);

  useEffect(() => {
    const token = searchParams.get('token');
    const email = searchParams.get('email');

    if (!token || !email) {
      setStatus('error');
      setMessage('Invalid invitation link. Missing token or email.');
      setLoading(false);
      return;
    }

    handleAcceptInvitation(token, email);
  }, [searchParams]);

  const handleAcceptInvitation = async (token, email) => {
    try {
      const response = await startupApi.acceptInvitation(token, email);
      const data = response.data;

      // Check the response to determine the status
      if (data.success) {
        if (data.requiresRegistration) {
          // User doesn't exist, needs to register
          setStatus('needs-register');
          setMessage(data.message || 'Please register to accept this invitation');
          setCompanyInfo(data.companyInfo);
        } else if (data.requiresLogin) {
          // User exists but not logged in
          setStatus('needs-login');
          setMessage(data.message || 'Please login to accept this invitation');
          setCompanyInfo(data.companyInfo);
        } else {
          // Successfully added to team
          setStatus('success');
          setMessage(data.message || 'You have been successfully added to the team!');
          setCompanyInfo(data.companyInfo);
          
          // Redirect after 3 seconds
          setTimeout(() => {
            if (isAuthenticated) {
              navigate('/startup');
            } else {
              navigate('/login');
            }
          }, 3000);
        }
      } else {
        setStatus('error');
        setMessage(data.message || 'Failed to accept invitation');
      }
    } catch (err) {
      console.error('Invitation error:', err);
      const errorMessage = err.response?.data?.message || 'Failed to accept invitation. The link may be invalid or expired.';
      setStatus('error');
      setMessage(errorMessage);
      
      // Check if it's a registration required error
      if (errorMessage.includes('register') || errorMessage.includes('not found')) {
        setStatus('needs-register');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ 
        maxWidth: '600px', 
        margin: '4rem auto', 
        padding: '2rem',
        textAlign: 'center'
      }}>
        <div className="glass-panel" style={{ padding: '3rem' }}>
          <div style={{ 
            width: '48px', 
            height: '48px', 
            border: '4px solid rgba(245, 201, 88, 0.2)',
            borderTop: '4px solid var(--primary)',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1.5rem'
          }} />
          <h2 style={{ marginBottom: '1rem' }}>Processing Invitation...</h2>
          <p style={{ color: 'var(--text-muted)' }}>Please wait while we verify your invitation.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      maxWidth: '600px', 
      margin: '4rem auto', 
      padding: '2rem'
    }}>
      <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
        {/* Company Info Header */}
        {companyInfo && (
          <div style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--glass-border)' }}>
            {companyInfo.logo && (
              <img 
                src={companyInfo.logo} 
                alt={companyInfo.companyName}
                style={{ 
                  width: '80px', 
                  height: '80px', 
                  borderRadius: '12px', 
                  marginBottom: '1rem',
                  objectFit: 'cover'
                }}
              />
            )}
            <h2 style={{ marginBottom: '0.5rem' }}>{companyInfo.companyName}</h2>
            {companyInfo.description && (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                {companyInfo.description.substring(0, 150)}...
              </p>
            )}
            {companyInfo.website && (
              <a 
                href={companyInfo.website} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ 
                  color: 'var(--primary)', 
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  marginTop: '0.5rem',
                  display: 'inline-block'
                }}
              >
                Visit Website →
              </a>
            )}
          </div>
        )}

        {/* Success State */}
        {status === 'success' && (
          <>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: 'rgba(16, 185, 129, 0.1)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 1.5rem',
              border: '3px solid var(--success)'
            }}>
              <CheckCircle size={40} color="var(--success)" />
            </div>
            <h1 style={{ marginBottom: '1rem', color: 'var(--success)' }}>Invitation Accepted!</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
              {message}
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Redirecting you in a moment...
            </p>
          </>
        )}

        {/* Error State */}
        {status === 'error' && (
          <>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: 'rgba(239, 68, 68, 0.1)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 1.5rem',
              border: '3px solid #ef4444'
            }}>
              <XCircle size={40} color="#ef4444" />
            </div>
            <h1 style={{ marginBottom: '1rem', color: '#ef4444' }}>Invitation Invalid</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
              {message}
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link to="/" className="btn btn-primary">
                Go to Home
              </Link>
              <Link to="/login" className="btn btn-secondary">
                Login
              </Link>
            </div>
          </>
        )}

        {/* Needs Registration */}
        {status === 'needs-register' && (
          <>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: 'rgba(245, 201, 88, 0.1)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 1.5rem',
              border: '3px solid var(--primary)'
            }}>
              <UserPlus size={40} color="var(--primary)" />
            </div>
            <h1 style={{ marginBottom: '1rem' }}>Join the Team!</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem', lineHeight: '1.6' }}>
              {message || 'You\'ve been invited to join this startup team. Please create an account to accept the invitation.'}
            </p>
            <div style={{ 
              background: 'rgba(245, 201, 88, 0.1)', 
              padding: '1.5rem', 
              borderRadius: '0.75rem', 
              marginBottom: '2rem',
              border: '1px solid rgba(245, 201, 88, 0.2)'
            }}>
              <p style={{ marginBottom: '0.5rem', fontWeight: '600' }}>Next Steps:</p>
              <ol style={{ textAlign: 'left', color: 'var(--text-muted)', paddingLeft: '1.5rem', lineHeight: '1.8' }}>
                <li>Create an account using the email you received the invitation on</li>
                <li>After registration, you'll automatically be added to the team</li>
                <li>You can then access the startup dashboard</li>
              </ol>
            </div>
            <Link 
              to={`/register?email=${encodeURIComponent(searchParams.get('email') || '')}`}
              className="btn btn-primary"
              style={{ padding: '1rem 2rem', fontSize: '1.1rem', width: '100%', maxWidth: '300px' }}
            >
              <UserPlus size={20} /> Create Account
            </Link>
            <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '600' }}>Login here</Link>
            </p>
          </>
        )}

        {/* Needs Login */}
        {status === 'needs-login' && (
          <>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: 'rgba(139, 95, 185, 0.1)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 1.5rem',
              border: '3px solid var(--secondary)'
            }}>
              <LogIn size={40} color="var(--secondary)" />
            </div>
            <h1 style={{ marginBottom: '1rem' }}>Login Required</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem', lineHeight: '1.6' }}>
              {message || 'Please login to your account to accept this team invitation.'}
            </p>
            <div style={{ 
              background: 'rgba(139, 95, 185, 0.1)', 
              padding: '1.5rem', 
              borderRadius: '0.75rem', 
              marginBottom: '2rem',
              border: '1px solid rgba(139, 95, 185, 0.2)'
            }}>
              <p style={{ marginBottom: '0.5rem', fontWeight: '600' }}>After logging in:</p>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                You'll be automatically added to the team and can access the startup dashboard.
              </p>
            </div>
            <Link 
              to={`/login?email=${encodeURIComponent(searchParams.get('email') || '')}`}
              className="btn btn-primary"
              style={{ padding: '1rem 2rem', fontSize: '1.1rem', width: '100%', maxWidth: '300px' }}
            >
              <LogIn size={20} /> Login to Accept
            </Link>
            <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Don't have an account? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: '600' }}>Register here</Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default AcceptInvitation;

