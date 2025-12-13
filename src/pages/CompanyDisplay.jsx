import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { startupApi } from '../api/endpoints';
import { Building2, MapPin, Calendar, Users, Globe, Award, TrendingUp, Mail, Phone, Linkedin, Twitter, Facebook, Instagram, Github } from 'lucide-react';

const CompanyDisplay = () => {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompany();
  }, [id]);

  const fetchCompany = async () => {
    try {
      const res = await startupApi.showCompany(id);
      setCompany(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to load company information');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}>Loading...</div>;
  }

  if (!company) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}>Company not found</div>;
  }

  return (
    <div>
      {/* Hero Section */}
      <div className="glass-panel" style={{ padding: '3rem', marginBottom: '2rem', textAlign: 'center' }}>
        {company.logo && (
          <img 
            src={company.logo} 
            alt={company.companyName} 
            style={{ 
              width: '120px', 
              height: '120px', 
              borderRadius: '20px', 
              marginBottom: '1.5rem',
              objectFit: 'cover'
            }} 
          />
        )}
        <h1 style={{ marginBottom: '0.5rem' }}>{company.companyName}</h1>
        {company.description && (
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto' }}>
            {company.description}
          </p>
        )}
        {company.website && (
          <a 
            href={company.website} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              color: 'var(--primary)', 
              textDecoration: 'none',
              marginTop: '1rem'
            }}
          >
            <Globe size={18} /> Visit Website
          </a>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {/* Company Details */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Company Details</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {company.industry && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Building2 size={20} color="var(--primary)" />
                <div>
                  <div style={{ fontWeight: '600' }}>Industry</div>
                  <div style={{ color: 'var(--text-muted)' }}>{company.industry}</div>
                </div>
              </div>
            )}
            
            {company.location && (company.location.city || company.location.country) && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <MapPin size={20} color="var(--primary)" />
                <div>
                  <div style={{ fontWeight: '600' }}>Location</div>
                  <div style={{ color: 'var(--text-muted)' }}>
                    {[company.location.city, company.location.state, company.location.country].filter(Boolean).join(', ')}
                  </div>
                </div>
              </div>
            )}
            
            {company.foundedDate && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Calendar size={20} color="var(--primary)" />
                <div>
                  <div style={{ fontWeight: '600' }}>Founded</div>
                  <div style={{ color: 'var(--text-muted)' }}>
                    {new Date(company.foundedDate).getFullYear()}
                  </div>
                </div>
              </div>
            )}
            
            {company.size && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Users size={20} color="var(--primary)" />
                <div>
                  <div style={{ fontWeight: '600' }}>Company Size</div>
                  <div style={{ color: 'var(--text-muted)' }}>{company.size}</div>
                </div>
              </div>
            )}
            
            {company.stage && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <TrendingUp size={20} color="var(--primary)" />
                <div>
                  <div style={{ fontWeight: '600' }}>Stage</div>
                  <div style={{ color: 'var(--text-muted)' }}>{company.stage}</div>
                </div>
              </div>
            )}
            
            {company.fundingStage && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Award size={20} color="var(--primary)" />
                <div>
                  <div style={{ fontWeight: '600' }}>Funding Stage</div>
                  <div style={{ color: 'var(--text-muted)' }}>{company.fundingStage}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mission & Vision */}
        {(company.mission || company.vision) && (
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Mission & Vision</h2>
            {company.mission && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>Mission</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{company.mission}</p>
              </div>
            )}
            {company.vision && (
              <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--secondary)' }}>Vision</h3>
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{company.vision}</p>
              </div>
            )}
          </div>
        )}

        {/* Contact & Social */}
        {(company.contactInfo || company.socialMedia) && (
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Contact & Social</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {company.contactInfo?.email && (
                <a href={`mailto:${company.contactInfo.email}`} style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-main)', textDecoration: 'none' }}>
                  <Mail size={20} color="var(--primary)" />
                  <span>{company.contactInfo.email}</span>
                </a>
              )}
              {company.contactInfo?.phone && (
                <a href={`tel:${company.contactInfo.phone}`} style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-main)', textDecoration: 'none' }}>
                  <Phone size={20} color="var(--primary)" />
                  <span>{company.contactInfo.phone}</span>
                </a>
              )}
              {company.socialMedia?.linkedin && (
                <a href={company.socialMedia.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-main)', textDecoration: 'none' }}>
                  <Linkedin size={20} color="#0077b5" />
                  <span>LinkedIn</span>
                </a>
              )}
              {company.socialMedia?.twitter && (
                <a href={company.socialMedia.twitter} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-main)', textDecoration: 'none' }}>
                  <Twitter size={20} color="#1da1f2" />
                  <span>Twitter</span>
                </a>
              )}
              {company.socialMedia?.github && (
                <a href={company.socialMedia.github} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-main)', textDecoration: 'none' }}>
                  <Github size={20} color="white" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Journey Story */}
      {company.journey?.story && (
        <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Our Journey</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', whiteSpace: 'pre-wrap' }}>
            {company.journey.story}
          </p>
        </div>
      )}

      {/* Milestones */}
      {company.journey?.milestones && company.journey.milestones.length > 0 && (
        <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Milestones</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {company.journey.milestones.map((milestone, index) => (
              <div key={index} style={{ padding: '1rem', background: 'rgba(245, 201, 88, 0.05)', borderRadius: '0.5rem', borderLeft: '3px solid var(--primary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3 style={{ margin: 0 }}>{milestone.title}</h3>
                  <span className="badge badge-success">{milestone.type}</span>
                </div>
                {milestone.description && (
                  <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{milestone.description}</p>
                )}
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  {new Date(milestone.date).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Achievements */}
      {company.journey?.achievements && company.journey.achievements.length > 0 && (
        <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Achievements</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {company.journey.achievements.map((achievement, index) => (
              <div key={index} style={{ padding: '1rem', background: 'rgba(139, 95, 185, 0.05)', borderRadius: '0.5rem', borderLeft: '3px solid var(--secondary)' }}>
                <h3 style={{ margin: 0, marginBottom: '0.5rem' }}>{achievement.title}</h3>
                {achievement.description && (
                  <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{achievement.description}</p>
                )}
                {achievement.date && (
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    {new Date(achievement.date).toLocaleDateString()}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Products */}
      {company.products && company.products.length > 0 && (
        <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Products</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
            {company.products.map((product, index) => (
              <div key={index} style={{ padding: '1.5rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '0.5rem' }}>
                <h3 style={{ marginBottom: '0.5rem' }}>{product.name}</h3>
                {product.description && (
                  <p style={{ color: 'var(--text-muted)' }}>{product.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tags */}
      {company.tags && company.tags.length > 0 && (
        <div style={{ marginTop: '2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {company.tags.map((tag, index) => (
            <span key={index} className="badge badge-success">{tag}</span>
          ))}
        </div>
      )}
    </div>
  );
};

export default CompanyDisplay;

