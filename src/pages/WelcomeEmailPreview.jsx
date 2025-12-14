import React, { useState } from 'react';
import { Mail, CheckCircle, User, Building2, Sparkles, ArrowRight, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const WelcomeEmailPreview = () => {
  const [selectedRole, setSelectedRole] = useState('Student'); // 'Student' or 'Startup'

  const studentFeatures = [
    { icon: '📝', title: 'Complete Your Profile', desc: 'Add your skills, experience, and projects' },
    { icon: '🔍', title: 'Discover Opportunities', desc: 'Find exciting startup opportunities' },
    { icon: '🤝', title: 'Connect with Startups', desc: 'Build your professional network' },
    { icon: '💼', title: 'Build Your Career', desc: 'Showcase your talents to innovative companies' },
  ];

  const startupFeatures = [
    { icon: '🏢', title: 'Showcase Your Company', desc: 'Tell your startup\'s story and journey' },
    { icon: '👥', title: 'Connect with Students', desc: 'Find talented students for your team' },
    { icon: '📢', title: 'Post Opportunities', desc: 'Share updates and job openings' },
    { icon: '🚀', title: 'Build Your Team', desc: 'Invite members and grow together' },
  ];

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, rgba(245, 201, 88, 0.1) 0%, rgba(139, 95, 185, 0.1) 100%)',
      padding: 'clamp(1rem, 3vw, 2rem)'
    }}>
      <div style={{ 
        maxWidth: '800px', 
        margin: '0 auto',
        padding: 'clamp(1rem, 3vw, 2rem)'
      }}>
        {/* Header */}
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '2rem' 
        }}>
          <h1 style={{ 
            fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
            marginBottom: '0.5rem',
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Welcome Email Template Preview
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)' }}>
            Preview how welcome emails appear to new users
          </p>
        </div>

        {/* Role Selector */}
        <div className="glass-panel" style={{ 
          padding: '1.5rem', 
          marginBottom: '2rem',
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={() => setSelectedRole('Student')}
            className={`btn ${selectedRole === 'Student' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ 
              padding: '0.75rem 1.5rem',
              fontSize: 'clamp(0.9rem, 2vw, 1rem)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <User size={20} />
            Student Email
          </button>
          <button
            onClick={() => setSelectedRole('Startup')}
            className={`btn ${selectedRole === 'Startup' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ 
              padding: '0.75rem 1.5rem',
              fontSize: 'clamp(0.9rem, 2vw, 1rem)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <Building2 size={20} />
            Startup Email
          </button>
        </div>

        {/* Email Preview */}
        <div className="glass-panel" style={{ 
          padding: '0',
          overflow: 'hidden',
          borderRadius: '1rem',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)'
        }}>
          {/* Email Header */}
          <div style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
            padding: 'clamp(2rem, 5vw, 3rem)',
            textAlign: 'center',
            color: 'white'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
              backdropFilter: 'blur(10px)'
            }}>
              <Sparkles size={40} color="white" />
            </div>
            <h1 style={{ 
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              marginBottom: '0.5rem',
              fontWeight: '700'
            }}>
              Welcome to StartConnect! 🎉
            </h1>
            <p style={{ 
              fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
              opacity: 0.95,
              marginTop: '0.5rem'
            }}>
              Hello <strong>John Doe</strong>!
            </p>
          </div>

          {/* Email Body */}
          <div style={{ 
            padding: 'clamp(2rem, 5vw, 3rem)',
            background: 'white',
            color: '#333'
          }}>
            <p style={{ 
              fontSize: 'clamp(1rem, 2vw, 1.125rem)',
              lineHeight: '1.8',
              marginBottom: '2rem',
              color: '#555'
            }}>
              We're thrilled to have you join our community! StartConnect is your gateway to connecting 
              {selectedRole === 'Student' 
                ? ' with innovative startups and building your career.' 
                : ' with talented students and growing your team.'}
            </p>

            {/* Features Section */}
            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ 
                fontSize: 'clamp(1.25rem, 3vw, 1.5rem)',
                marginBottom: '1.5rem',
                color: '#333',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <Sparkles size={24} color="var(--primary)" />
                What You Can Do:
              </h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem'
              }}>
                {(selectedRole === 'Student' ? studentFeatures : startupFeatures).map((feature, idx) => (
                  <div key={idx} style={{
                    padding: '1.5rem',
                    background: 'rgba(245, 201, 88, 0.05)',
                    borderRadius: '0.75rem',
                    border: '1px solid rgba(245, 201, 88, 0.2)',
                    transition: 'transform 0.2s, box-shadow 0.2s'
                  }}>
                    <div style={{ 
                      fontSize: '2rem', 
                      marginBottom: '0.75rem' 
                    }}>
                      {feature.icon}
                    </div>
                    <h3 style={{ 
                      fontSize: 'clamp(1rem, 2vw, 1.125rem)',
                      marginBottom: '0.5rem',
                      color: '#333',
                      fontWeight: '600'
                    }}>
                      {feature.title}
                    </h3>
                    <p style={{ 
                      fontSize: 'clamp(0.875rem, 1.5vw, 1rem)',
                      color: '#666',
                      lineHeight: '1.6',
                      margin: 0
                    }}>
                      {feature.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Verification Section */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(245, 201, 88, 0.1) 0%, rgba(139, 95, 185, 0.1) 100%)',
              padding: '2rem',
              borderRadius: '0.75rem',
              marginBottom: '2rem',
              textAlign: 'center',
              border: '2px solid rgba(245, 201, 88, 0.3)'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'rgba(245, 201, 88, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem'
              }}>
                <Shield size={30} color="var(--primary)" />
              </div>
              <h3 style={{ 
                fontSize: 'clamp(1.125rem, 2.5vw, 1.25rem)',
                marginBottom: '0.75rem',
                color: '#333'
              }}>
                Verify Your Email Address
              </h3>
              <p style={{ 
                fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                color: '#666',
                marginBottom: '1.5rem',
                lineHeight: '1.6'
              }}>
                Please verify your email to activate your account and unlock all features.
              </p>
              <a
                href="#"
                style={{
                  display: 'inline-block',
                  padding: '1rem 2rem',
                  background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '0.5rem',
                  fontWeight: '600',
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  boxShadow: '0 4px 15px rgba(245, 201, 88, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(245, 201, 88, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(245, 201, 88, 0.3)';
                }}
              >
                Verify Email Address
                <ArrowRight size={18} style={{ marginLeft: '0.5rem', display: 'inline-block', verticalAlign: 'middle' }} />
              </a>
            </div>

            {/* Footer */}
            <div style={{
              paddingTop: '2rem',
              borderTop: '1px solid #e5e7eb',
              textAlign: 'center'
            }}>
              <p style={{ 
                fontSize: 'clamp(0.875rem, 1.5vw, 1rem)',
                color: '#666',
                marginBottom: '1rem',
                lineHeight: '1.6'
              }}>
                If you have any questions, feel free to reach out to our support team.
              </p>
              <p style={{ 
                fontSize: 'clamp(0.75rem, 1.5vw, 0.875rem)',
                color: '#999',
                margin: 0
              }}>
                Welcome aboard!<br />
                The StartConnect Team
              </p>
            </div>
          </div>
        </div>

        {/* Endpoint Info */}
        <div className="glass-panel" style={{ 
          padding: '1.5rem',
          marginTop: '2rem'
        }}>
          <h3 style={{ 
            fontSize: 'clamp(1.125rem, 2.5vw, 1.25rem)',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <Mail size={20} color="var(--primary)" />
            Endpoint Information
          </h3>
          <div style={{ 
            background: 'rgba(245, 201, 88, 0.05)',
            padding: '1rem',
            borderRadius: '0.5rem',
            border: '1px solid rgba(245, 201, 88, 0.2)'
          }}>
            <p style={{ marginBottom: '0.5rem', fontSize: 'clamp(0.875rem, 1.5vw, 1rem)' }}>
              <strong>Endpoint:</strong> <code style={{ 
                background: 'rgba(0, 0, 0, 0.05)',
                padding: '0.25rem 0.5rem',
                borderRadius: '0.25rem',
                fontSize: '0.9em'
              }}>POST /api/auth/register</code>
            </p>
            <p style={{ marginBottom: '0.5rem', fontSize: 'clamp(0.875rem, 1.5vw, 1rem)' }}>
              <strong>Trigger:</strong> Automatically sent when a new user registers
            </p>
            <p style={{ margin: 0, fontSize: 'clamp(0.875rem, 1.5vw, 1rem)' }}>
              <strong>Status:</strong> <span style={{ color: 'var(--success)' }}>✓ Active</span>
            </p>
          </div>
        </div>

        {/* Back Link */}
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/" className="btn btn-secondary" style={{ 
            padding: '0.75rem 1.5rem',
            fontSize: 'clamp(0.9rem, 2vw, 1rem)'
          }}>
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WelcomeEmailPreview;

