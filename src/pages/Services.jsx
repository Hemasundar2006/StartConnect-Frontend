import React from 'react';
import { Search, ShieldCheck, Zap, Globe, Users, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <div>
      <div className="page-header" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Our Services</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          Comprehensive solutions for the entire startup ecosystem, connecting talent with opportunity.
        </p>
      </div>

      <div style={{ display: 'grid', gap: '4rem' }}>
        {/* Service 1 */}
        <div className="glass-panel service-grid" style={{ 
          padding: 'clamp(2rem, 4vw, 3rem)', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: 'clamp(2rem, 4vw, 3rem)', 
          alignItems: 'center' 
        }}>
          <div className="service-content">
            <div style={{ display: 'inline-flex', padding: '0.75rem', background: 'rgba(245, 201, 88, 0.1)', borderRadius: '12px', marginBottom: '1.5rem' }}>
              <Users size={32} color="var(--primary)" />
            </div>
            <h2 style={{ 
              fontSize: 'clamp(1.5rem, 4vw, 2rem)', 
              marginBottom: '1rem' 
            }}>
              Talent Acquisition
            </h2>
            <p style={{ 
              color: 'var(--text-muted)', 
              lineHeight: '1.7', 
              marginBottom: '2rem',
              fontSize: 'clamp(0.9rem, 2vw, 1rem)'
            }}>
              Streamline your hiring process with our targeted matchmaking. We connect startups with pre-vetted students who possess specific skill sets, from full-stack development to digital marketing.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
              {[
                'AI-driven candidate matching',
                'Skill verification badges',
                'Direct messaging with candidates',
                'Internship management tools'
              ].map(item => (
                <li key={item} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.75rem', 
                  marginBottom: '0.5rem', 
                  color: '#e2e8f0',
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)'
                }}>
                  <ShieldCheck size={18} color="var(--success)" /> {item}
                </li>
              ))}
            </ul>
            <Link to="/register" className="btn btn-primary">Start Hiring</Link>
          </div>
          <div className="service-visual" style={{ 
            background: 'linear-gradient(135deg, rgba(245, 201, 88, 0.1), rgba(139, 95, 185, 0.1))', 
            borderRadius: '20px', 
            height: '100%', 
            minHeight: '300px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center' 
          }}>
            {/* Abstract Placeholder Graphic */}
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', marginBottom: '1rem' }}>🚀</div>
              <div style={{ 
                color: 'var(--text-muted)',
                fontSize: 'clamp(0.9rem, 2vw, 1rem)'
              }}>
                Boost Your Team
              </div>
            </div>
          </div>
        </div>

        {/* Service 2 */}
        <div className="glass-panel service-grid" style={{ 
          padding: 'clamp(2rem, 4vw, 3rem)', 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: 'clamp(2rem, 4vw, 3rem)', 
          alignItems: 'center' 
        }}>
           <div className="service-visual" style={{ 
             order: 1, 
             background: 'linear-gradient(135deg, rgba(139, 95, 185, 0.1), rgba(245, 201, 88, 0.1))', 
             borderRadius: '20px', 
             height: '100%', 
             minHeight: '300px', 
             display: 'flex', 
             alignItems: 'center', 
             justifyContent: 'center' 
           }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', marginBottom: '1rem' }}>🎓</div>
              <div style={{ 
                color: 'var(--text-muted)',
                fontSize: 'clamp(0.9rem, 2vw, 1rem)'
              }}>
                Launch Your Career
              </div>
            </div>
          </div>
          <div className="service-content" style={{ order: 2 }}>
            <div style={{ display: 'inline-flex', padding: '0.75rem', background: 'rgba(139, 95, 185, 0.1)', borderRadius: '12px', marginBottom: '1.5rem' }}>
              <TrendingUp size={32} color="var(--secondary)" />
            </div>
            <h2 style={{ 
              fontSize: 'clamp(1.5rem, 4vw, 2rem)', 
              marginBottom: '1rem' 
            }}>
              Student Accelerator
            </h2>
            <p style={{ 
              color: 'var(--text-muted)', 
              lineHeight: '1.7', 
              marginBottom: '2rem',
              fontSize: 'clamp(0.9rem, 2vw, 1rem)'
            }}>
              More than just a job board. We provide resources to help students transition from academia to industry. Get access to mentorship, workshops, and real-world projects.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
               {[
                'Exclusive startup projects',
                'Portfolio builder tools',
                'Industry mentorship programs',
                'Certification verified opportunities'
              ].map(item => (
                <li key={item} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.75rem', 
                  marginBottom: '0.5rem', 
                  color: '#e2e8f0',
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)'
                }}>
                  <ShieldCheck size={18} color="var(--success)" /> {item}
                </li>
              ))}
            </ul>
            <Link to="/register" className="btn btn-secondary">Join as Student</Link>
          </div>
        </div>

        {/* Service 3: Ecosystem */}
        <div style={{ 
          textAlign: 'center', 
          padding: 'clamp(2rem, 5vw, 4rem) clamp(1rem, 3vw, 2rem)' 
        }}>
          <h2 style={{ 
            marginBottom: '3rem',
            fontSize: 'clamp(1.5rem, 4vw, 2rem)'
          }}>
            Why Choose StartConnect?
          </h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: 'clamp(1.5rem, 3vw, 2rem)' 
          }}>
             <div className="glass-panel" style={{ 
               padding: 'clamp(1.5rem, 3vw, 2rem)' 
             }}>
                <Zap size={40} color="#eab308" style={{ marginBottom: '1.5rem' }} />
                <h3 style={{ 
                  fontSize: 'clamp(1.1rem, 3vw, 1.3rem)',
                  marginBottom: '1rem'
                }}>
                  Fast & Efficient
                </h3>
                <p style={{ 
                  color: 'var(--text-muted)', 
                  marginTop: '1rem',
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                  lineHeight: '1.6'
                }}>
                  Cut hiring time by 50% with our streamlined integrated platform.
                </p>
             </div>
             <div className="glass-panel" style={{ 
               padding: 'clamp(1.5rem, 3vw, 2rem)' 
             }}>
                <ShieldCheck size={40} color="var(--success)" style={{ marginBottom: '1.5rem' }} />
                <h3 style={{ 
                  fontSize: 'clamp(1.1rem, 3vw, 1.3rem)',
                  marginBottom: '1rem'
                }}>
                  Verified Profiles
                </h3>
                <p style={{ 
                  color: 'var(--text-muted)', 
                  marginTop: '1rem',
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                  lineHeight: '1.6'
                }}>
                  Every startup and student is vetted to ensure quality and safety.
                </p>
             </div>
             <div className="glass-panel" style={{ 
               padding: 'clamp(1.5rem, 3vw, 2rem)' 
             }}>
                <Globe size={40} color="#3b82f6" style={{ marginBottom: '1.5rem' }} />
                <h3 style={{ 
                  fontSize: 'clamp(1.1rem, 3vw, 1.3rem)',
                  marginBottom: '1rem'
                }}>
                  Remote First
                </h3>
                <p style={{ 
                  color: 'var(--text-muted)', 
                  marginTop: '1rem',
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                  lineHeight: '1.6'
                }}>
                  Built for the modern world. Find opportunities anywhere, anytime.
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
