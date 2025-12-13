import React from 'react';
import { Linkedin, Twitter, Github } from 'lucide-react';

const About = () => {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div className="page-header" style={{ 
        textAlign: 'center', 
        marginBottom: 'clamp(2rem, 5vw, 4rem)',
        padding: '0 1rem'
      }}>
        <h1 style={{ 
          fontSize: 'clamp(2rem, 6vw, 3.5rem)', 
          fontWeight: '800', 
          marginBottom: '1.5rem', 
          background: 'linear-gradient(to right, var(--primary), var(--secondary))', 
          WebkitBackgroundClip: 'text', 
          WebkitTextFillColor: 'transparent',
          lineHeight: '1.2'
        }}>
          About StartConnect
        </h1>
        <p style={{ 
          fontSize: 'clamp(1rem, 3vw, 1.5rem)', 
          color: '#e2e8f0', 
          lineHeight: '1.6',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          Empowering the next generation of creators and builders.
        </p>
      </div>

      <div className="glass-panel" style={{ 
        padding: 'clamp(2rem, 4vw, 3rem)', 
        marginBottom: 'clamp(2rem, 4vw, 3rem)' 
      }}>
        <h2 style={{ 
          marginBottom: '1.5rem',
          fontSize: 'clamp(1.3rem, 3vw, 1.8rem)'
        }}>
          Our Mission
        </h2>
        <p style={{ 
          fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)', 
          color: 'var(--text-muted)', 
          lineHeight: '1.8', 
          marginBottom: '2rem' 
        }}>
          At StartConnect, we believe that innovation happens when ambitious minds meet real-world challenges. 
          Our mission is to democratize access to the startup ecosystem for students everywhere, while providing early-stage companies 
          with the raw talent and energy they need to scale.
        </p>
        <p style={{ 
          fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)', 
          color: 'var(--text-muted)', 
          lineHeight: '1.8' 
        }}>
          We are not just a job board; we are a community. We bridge the gap between academic theory and practical application, 
          fostering a culture of learning, building, and growing together.
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: 'clamp(1.5rem, 3vw, 2rem)', 
        marginBottom: 'clamp(2rem, 5vw, 4rem)' 
      }}>
        <div className="glass-panel" style={{ 
          padding: 'clamp(1.5rem, 3vw, 2.5rem)' 
        }}>
           <h3 style={{ 
             fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', 
             marginBottom: '1rem', 
             color: 'var(--primary)' 
           }}>
             Our Vision
           </h3>
           <p style={{ 
             color: 'var(--text-muted)', 
             lineHeight: '1.6',
             fontSize: 'clamp(0.9rem, 2vw, 1rem)'
           }}>
             To become the global standard for student-startup collaboration, where every student has the opportunity 
             to contribute to the companies of tomorrow.
           </p>
        </div>
        <div className="glass-panel" style={{ 
          padding: 'clamp(1.5rem, 3vw, 2.5rem)' 
        }}>
           <h3 style={{ 
             fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', 
             marginBottom: '1rem', 
             color: 'var(--secondary)' 
           }}>
             Our Values
           </h3>
           <ul style={{ 
             paddingLeft: '1.5rem', 
             color: 'var(--text-muted)', 
             lineHeight: '1.8',
             fontSize: 'clamp(0.9rem, 2vw, 1rem)'
           }}>
             <li style={{ marginBottom: '0.5rem' }}>Innovation First</li>
             <li style={{ marginBottom: '0.5rem' }}>Accessibility for All</li>
             <li style={{ marginBottom: '0.5rem' }}>Transparent Growth</li>
             <li>Community Driven</li>
           </ul>
        </div>
      </div>

      <div style={{ textAlign: 'center' }}>
        <h2 style={{ 
          marginBottom: '3rem',
          fontSize: 'clamp(1.5rem, 4vw, 2rem)'
        }}>
          Meet the Team
        </h2>
        <div className="team-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: 'clamp(1.5rem, 3vw, 2rem)' 
        }}>
           {[1, 2, 3].map((item) => (
             <div key={item} className="glass-panel" style={{ 
               padding: 'clamp(1.5rem, 3vw, 2rem)' 
             }}>
                <div style={{ 
                  width: 'clamp(80px, 15vw, 100px)', 
                  height: 'clamp(80px, 15vw, 100px)', 
                  background: '#333', 
                  borderRadius: '50%', 
                  margin: '0 auto 1.5rem', 
                  overflow: 'hidden' 
                }}>
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${item}`} 
                    alt="Team Member" 
                    style={{ width: '100%', height: '100%' }} 
                  />
                </div>
                <h3 style={{ 
                  fontSize: 'clamp(1.1rem, 3vw, 1.3rem)',
                  marginBottom: '0.5rem'
                }}>
                  Team Member {item}
                </h3>
                <p style={{ 
                  color: 'var(--text-muted)', 
                  marginBottom: '1rem', 
                  fontSize: 'clamp(0.8rem, 2vw, 0.9rem)' 
                }}>
                  Co-Founder
                </p>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  gap: '1rem' 
                }}>
                  <Linkedin size={18} style={{ cursor: 'pointer', color: '#0077b5' }} />
                  <Twitter size={18} style={{ cursor: 'pointer', color: '#1da1f2' }} />
                  <Github size={18} style={{ cursor: 'pointer', color: '#fff' }} />
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default About;
