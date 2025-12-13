import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Users, Briefcase, ChevronRight } from 'lucide-react';

const Home = () => {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Hero Section */}
      <section className="hero-section" style={{ 
        textAlign: 'center', 
        padding: 'clamp(3rem, 8vw, 5rem) clamp(1rem, 4vw, 2rem)', 
        position: 'relative',
        maxWidth: '900px',
        margin: '0 auto',
        width: '100%'
      }}>
        
        <div className="badge" style={{ 
          background: 'rgba(245, 201, 88, 0.1)', 
          color: 'var(--primary)', 
          padding: '0.5rem 1rem', 
          borderRadius: '2rem', 
          display: 'inline-block', 
          marginBottom: '1.5rem',
          border: '1px solid rgba(245, 201, 88, 0.2)',
          fontSize: 'clamp(0.8rem, 2vw, 0.9rem)'
        }}>
          🚀 The Future of Internship Recruiting
        </div>
        
        <h1 className="hero-title" style={{
          fontSize: 'clamp(1.75rem, 6vw, 3.5rem)',
          lineHeight: '1.2',
          marginBottom: '1.5rem',
          fontWeight: '800',
          textAlign: 'center',
          width: '100%'
        }}>
          Connect with the Next Generation of <span style={{ color: 'var(--primary)' }}>Innovators</span>
        </h1>
        
        <p className="hero-desc" style={{
          fontSize: 'clamp(0.95rem, 3vw, 1.2rem)',
          color: 'var(--text-muted)',
          lineHeight: '1.6',
          marginBottom: '2.5rem',
          maxWidth: '600px',
          margin: '0 auto 2.5rem auto',
          textAlign: 'center',
          width: '100%'
        }}>
          StartConnect bridges the gap between ambitious students and high-growth startups. 
          Discover opportunities, build your team, and accelerate your future.
        </p>
        
        <div className="hero-buttons" style={{
          display: 'flex',
          gap: 'clamp(0.75rem, 2vw, 1rem)',
          justifyContent: 'center',
          flexWrap: 'wrap',
          width: '100%',
          alignItems: 'center'
        }}>
          <Link 
            to="/register" 
            className="btn btn-primary" 
            style={{ 
              padding: 'clamp(0.875rem, 2vw, 1rem) clamp(1.5rem, 4vw, 2rem)', 
              fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)',
              minWidth: '140px',
              textAlign: 'center'
            }}
          >
            Get Started <ChevronRight size={20} />
          </Link>
          <Link 
            to="/about" 
            className="btn btn-secondary" 
            style={{ 
              padding: 'clamp(0.875rem, 2vw, 1rem) clamp(1.5rem, 4vw, 2rem)', 
              fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)',
              minWidth: '140px',
              textAlign: 'center'
            }}
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section style={{ padding: 'clamp(2rem, 5vw, 4rem) 0' }}>
        <div className="card-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 'clamp(1.5rem, 3vw, 2rem)'
        }}>
          <div className="glass-panel" style={{ 
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
            textAlign: 'center'
          }}>
            <div style={{ 
              background: 'rgba(245, 201, 88, 0.1)', 
              width: '50px', 
              height: '50px', 
              borderRadius: '12px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              marginBottom: '1.5rem',
              margin: '0 auto 1.5rem auto'
            }}>
              <Users size={24} color="var(--primary)" />
            </div>
            <h3 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', marginBottom: '1rem' }}>For Students</h3>
            <p style={{ 
              color: 'var(--text-muted)', 
              margin: '1rem 0',
              lineHeight: '1.6',
              fontSize: 'clamp(0.9rem, 2vw, 1rem)'
            }}>
              Access exclusive internship opportunities, gain real-world experience, and build your professional portfolio with verified startups.
            </p>
            <Link to="/register" style={{ 
              color: 'var(--primary)', 
              fontWeight: '600', 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.25rem',
              fontSize: 'clamp(0.9rem, 2vw, 1rem)'
            }}>
              Find Opportunities <ChevronRight size={16} />
            </Link>
          </div>

          <div className="glass-panel" style={{ 
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
            textAlign: 'center'
          }}>
            <div style={{ 
              background: 'rgba(168, 85, 247, 0.1)', 
              width: '50px', 
              height: '50px', 
              borderRadius: '12px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              marginBottom: '1.5rem',
              margin: '0 auto 1.5rem auto'
            }}>
              <Briefcase size={24} color="#a855f7" />
            </div>
            <h3 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', marginBottom: '1rem' }}>For Startups</h3>
            <p style={{ 
              color: 'var(--text-muted)', 
              margin: '1rem 0',
              lineHeight: '1.6',
              fontSize: 'clamp(0.9rem, 2vw, 1rem)'
            }}>
              Discover top talent from leading universities. Post roles, manage applications, and build your dream team with ease.
            </p>
            <Link to="/register" style={{ 
              color: '#a855f7', 
              fontWeight: '600', 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.25rem',
              fontSize: 'clamp(0.9rem, 2vw, 1rem)'
            }}>
              Hire Talent <ChevronRight size={16} />
            </Link>
          </div>

          <div className="glass-panel" style={{ 
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
            textAlign: 'center'
          }}>
            <div style={{ 
              background: 'rgba(139, 95, 185, 0.1)', 
              width: '50px', 
              height: '50px', 
              borderRadius: '12px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              marginBottom: '1.5rem',
              margin: '0 auto 1.5rem auto'
            }}>
              <Rocket size={24} color="var(--secondary)" />
            </div>
            <h3 style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', marginBottom: '1rem' }}>Innovation Hub</h3>
            <p style={{ 
              color: 'var(--text-muted)', 
              margin: '1rem 0',
              lineHeight: '1.6',
              fontSize: 'clamp(0.9rem, 2vw, 1rem)'
            }}>
              Join a community of innovators. Participate in hackathons, attend workshops, and network with industry leaders.
            </p>
            <Link to="/services" style={{ 
              color: 'var(--secondary)', 
              fontWeight: '600', 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.25rem',
              fontSize: 'clamp(0.9rem, 2vw, 1rem)'
            }}>
              Explore Hub <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="glass-panel" style={{ 
        padding: 'clamp(2rem, 5vw, 4rem)', 
        marginTop: '2rem', 
        textAlign: 'center' 
      }}>
        <h2 style={{ 
          marginBottom: '3rem',
          fontSize: 'clamp(1.5rem, 4vw, 2rem)'
        }}>
          Trusted by Leading Innovators
        </h2>
        <div className="stats-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
          gap: 'clamp(1rem, 3vw, 2rem)' 
        }}>
          {[
            { label: 'Active Students', value: '10,000+' },
            { label: 'Verified Startups', value: '500+' },
            { label: 'Internships Filled', value: '2,500+' },
            { label: 'Universities', value: '50+' }
          ].map((stat, i) => (
            <div key={i}>
              <div style={{ 
                fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', 
                fontWeight: 'bold', 
                color: 'white', 
                marginBottom: '0.5rem' 
              }}>
                {stat.value}
              </div>
              <div style={{ 
                color: 'var(--text-muted)',
                fontSize: 'clamp(0.9rem, 2vw, 1rem)'
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
