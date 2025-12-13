import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { authApi } from '../api/endpoints';
import { CheckCircle, XCircle, Mail, ArrowRight } from 'lucide-react';

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null); // 'success', 'error', 'verifying'
  const [message, setMessage] = useState('');

  const handleVerifyEmail = async (token) => {
    setStatus('verifying');
    try {
      const response = await authApi.verifyEmail(token);
      setStatus('success');
      setMessage(response.data?.message || 'Email verified successfully! You can now log in.');
    } catch (err) {
      setStatus('error');
      setMessage(err.response?.data?.message || 'Email verification failed. The link may be invalid or expired.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = searchParams.get('token');
    
    if (!token) {
      setStatus('error');
      setMessage('Invalid verification link. Missing token.');
      setLoading(false);
      return;
    }

    handleVerifyEmail(token);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <div style={{ 
      maxWidth: '600px', 
      margin: 'clamp(2rem, 5vw, 4rem) auto',
      padding: '0 1rem'
    }}>
      <div className="glass-panel" style={{ 
        padding: 'clamp(2rem, 5vw, 3rem)',
        textAlign: 'center'
      }}>
        {loading || status === 'verifying' ? (
          <>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: 'rgba(245, 201, 88, 0.1)', 
              margin: '0 auto 2rem', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              animation: 'pulse 2s infinite'
            }}>
              <Mail size={40} color="var(--primary)" />
            </div>
            <h2 style={{ 
              marginBottom: '1rem',
              fontSize: 'clamp(1.5rem, 4vw, 2rem)'
            }}>
              Verifying Your Email
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)' }}>
              Please wait while we verify your email address...
            </p>
          </>
        ) : status === 'success' ? (
          <>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: 'rgba(16, 185, 129, 0.1)', 
              margin: '0 auto 2rem', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center'
            }}>
              <CheckCircle size={40} color="var(--success)" />
            </div>
            <h2 style={{ 
              marginBottom: '1rem',
              fontSize: 'clamp(1.5rem, 4vw, 2rem)',
              color: 'var(--success)'
            }}>
              Email Verified!
            </h2>
            <p style={{ 
              color: 'var(--text-muted)', 
              fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
              marginBottom: '2rem',
              lineHeight: '1.6'
            }}>
              {message}
            </p>
            <Link 
              to="/login"
              className="btn btn-primary"
              style={{ 
                padding: '1rem 2rem', 
                fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              Continue to Login <ArrowRight size={20} />
            </Link>
          </>
        ) : (
          <>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              background: 'rgba(239, 68, 68, 0.1)', 
              margin: '0 auto 2rem', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center'
            }}>
              <XCircle size={40} color="#ef4444" />
            </div>
            <h2 style={{ 
              marginBottom: '1rem',
              fontSize: 'clamp(1.5rem, 4vw, 2rem)',
              color: '#ef4444'
            }}>
              Verification Failed
            </h2>
            <p style={{ 
              color: 'var(--text-muted)', 
              fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
              marginBottom: '2rem',
              lineHeight: '1.6'
            }}>
              {message}
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link 
                to="/login"
                className="btn btn-secondary"
                style={{ 
                  padding: '1rem 2rem', 
                  fontSize: 'clamp(0.9rem, 2vw, 1.1rem)'
                }}
              >
                Go to Login
              </Link>
              <Link 
                to="/register"
                className="btn btn-primary"
                style={{ 
                  padding: '1rem 2rem', 
                  fontSize: 'clamp(0.9rem, 2vw, 1.1rem)'
                }}
              >
                Register Again
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;

