import React from 'react';
import { Mail, UserPlus, Building2, ArrowRight, Users, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const InvitationEmailPreview = () => {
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
            Invitation Email Template Preview
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)' }}>
            Preview how team invitation emails appear to recipients
          </p>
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
            background: 'linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)',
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
              <UserPlus size={40} color="white" />
            </div>
            <h1 style={{ 
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              marginBottom: '0.5rem',
              fontWeight: '700'
            }}>
              You're Invited! 🎉
            </h1>
            <p style={{ 
              fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
              opacity: 0.95,
              marginTop: '0.5rem'
            }}>
              Join <strong>TechStart Innovations</strong>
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
              marginBottom: '1.5rem',
              color: '#555'
            }}>
              Hello <strong>Jane Smith</strong>,
            </p>

            <p style={{ 
              fontSize: 'clamp(1rem, 2vw, 1.125rem)',
              lineHeight: '1.8',
              marginBottom: '2rem',
              color: '#555'
            }}>
              You've been invited to join <strong>TechStart Innovations</strong> as a team member! 
              We're excited to have you on board and look forward to working together.
            </p>

            {/* Company Info Card */}
            <div style={{
              background: 'rgba(139, 95, 185, 0.05)',
              padding: '1.5rem',
              borderRadius: '0.75rem',
              marginBottom: '2rem',
              border: '2px solid rgba(139, 95, 185, 0.2)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '0.5rem',
                  background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '1.5rem',
                  fontWeight: 'bold'
                }}>
                  TS
                </div>
                <div>
                  <h3 style={{ 
                    fontSize: 'clamp(1.125rem, 2.5vw, 1.25rem)',
                    marginBottom: '0.25rem',
                    color: '#333',
                    fontWeight: '600'
                  }}>
                    TechStart Innovations
                  </h3>
                  <p style={{ 
                    fontSize: 'clamp(0.875rem, 1.5vw, 1rem)',
                    color: '#666',
                    margin: 0
                  }}>
                    Building the future of technology
                  </p>
                </div>
              </div>
              <p style={{ 
                fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                color: '#666',
                lineHeight: '1.6',
                margin: 0
              }}>
                We're a fast-growing startup focused on innovative solutions. Join us in our mission 
                to transform the tech industry!
              </p>
            </div>

            {/* Benefits Section */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ 
                fontSize: 'clamp(1.125rem, 2.5vw, 1.25rem)',
                marginBottom: '1rem',
                color: '#333',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <Users size={24} color="var(--secondary)" />
                What You'll Get:
              </h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0
              }}>
                {[
                  'Access to the startup dashboard',
                  'Collaborate with the team',
                  'View and manage company posts',
                  'Connect with other team members'
                ].map((benefit, idx) => (
                  <li key={idx} style={{
                    padding: '0.75rem 0',
                    fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                    color: '#555',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    borderBottom: idx < 3 ? '1px solid #e5e7eb' : 'none'
                  }}>
                    <CheckCircle size={20} color="var(--success)" style={{ flexShrink: 0 }} />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Section */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(139, 95, 185, 0.1) 0%, rgba(245, 201, 88, 0.1) 100%)',
              padding: '2rem',
              borderRadius: '0.75rem',
              marginBottom: '2rem',
              textAlign: 'center',
              border: '2px solid rgba(139, 95, 185, 0.3)'
            }}>
              <h3 style={{ 
                fontSize: 'clamp(1.125rem, 2.5vw, 1.25rem)',
                marginBottom: '0.75rem',
                color: '#333'
              }}>
                Ready to Join?
              </h3>
              <p style={{ 
                fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                color: '#666',
                marginBottom: '1.5rem',
                lineHeight: '1.6'
              }}>
                Click the button below to accept your invitation and get started!
              </p>
              <a
                href="#"
                style={{
                  display: 'inline-block',
                  padding: '1rem 2rem',
                  background: 'linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '0.5rem',
                  fontWeight: '600',
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  boxShadow: '0 4px 15px rgba(139, 95, 185, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(139, 95, 185, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(139, 95, 185, 0.3)';
                }}
              >
                Accept Invitation
                <ArrowRight size={18} style={{ marginLeft: '0.5rem', display: 'inline-block', verticalAlign: 'middle' }} />
              </a>
              <p style={{ 
                fontSize: 'clamp(0.75rem, 1.5vw, 0.875rem)',
                color: '#999',
                marginTop: '1rem',
                marginBottom: 0
              }}>
                This invitation link will expire in 7 days
              </p>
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
                If you didn't expect this invitation, you can safely ignore this email.
              </p>
              <p style={{ 
                fontSize: 'clamp(0.75rem, 1.5vw, 0.875rem)',
                color: '#999',
                margin: 0
              }}>
                Best regards,<br />
                The TechStart Innovations Team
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
            <Mail size={20} color="var(--secondary)" />
            Endpoint Information
          </h3>
          <div style={{ 
            display: 'grid',
            gap: '1rem'
          }}>
            {/* Send Invitation */}
            <div style={{ 
              background: 'rgba(139, 95, 185, 0.05)',
              padding: '1rem',
              borderRadius: '0.5rem',
              border: '1px solid rgba(139, 95, 185, 0.2)'
            }}>
              <p style={{ marginBottom: '0.5rem', fontSize: 'clamp(0.875rem, 1.5vw, 1rem)', fontWeight: '600' }}>
                Send Invitation:
              </p>
              <p style={{ marginBottom: '0.5rem', fontSize: 'clamp(0.875rem, 1.5vw, 1rem)' }}>
                <strong>Endpoint:</strong> <code style={{ 
                  background: 'rgba(0, 0, 0, 0.05)',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '0.25rem',
                  fontSize: '0.9em'
                }}>POST /api/startups/teams/invite</code>
              </p>
              <p style={{ marginBottom: '0.5rem', fontSize: 'clamp(0.875rem, 1.5vw, 1rem)' }}>
                <strong>Access:</strong> Protected (Startup Leader only)
              </p>
              <p style={{ margin: 0, fontSize: 'clamp(0.875rem, 1.5vw, 1rem)' }}>
                <strong>Body:</strong> <code style={{ 
                  background: 'rgba(0, 0, 0, 0.05)',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '0.25rem',
                  fontSize: '0.9em'
                }}>{`{ "email": "invitee@example.com" }`}</code>
              </p>
            </div>

            {/* Accept Invitation */}
            <div style={{ 
              background: 'rgba(245, 201, 88, 0.05)',
              padding: '1rem',
              borderRadius: '0.5rem',
              border: '1px solid rgba(245, 201, 88, 0.2)'
            }}>
              <p style={{ marginBottom: '0.5rem', fontSize: 'clamp(0.875rem, 1.5vw, 1rem)', fontWeight: '600' }}>
                Accept Invitation:
              </p>
              <p style={{ marginBottom: '0.5rem', fontSize: 'clamp(0.875rem, 1.5vw, 1rem)' }}>
                <strong>Endpoint:</strong> <code style={{ 
                  background: 'rgba(0, 0, 0, 0.05)',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '0.25rem',
                  fontSize: '0.9em'
                }}>GET /api/startups/teams/accept-invitation</code>
              </p>
              <p style={{ marginBottom: '0.5rem', fontSize: 'clamp(0.875rem, 1.5vw, 1rem)' }}>
                <strong>Access:</strong> Public
              </p>
              <p style={{ margin: 0, fontSize: 'clamp(0.875rem, 1.5vw, 1rem)' }}>
                <strong>Query:</strong> <code style={{ 
                  background: 'rgba(0, 0, 0, 0.05)',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '0.25rem',
                  fontSize: '0.9em'
                }}>?token={`{invitation_token}`}&email={`{invitee_email}`}</code>
              </p>
            </div>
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

export default InvitationEmailPreview;

