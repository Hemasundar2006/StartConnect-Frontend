import React, { useState, useEffect } from 'react';
import { startupApi } from '../api/endpoints';
import { Save, Building2, MapPin, Calendar, Users, Target, Award, Plus, X, Edit2, Trash2 } from 'lucide-react';

const StartupProfile = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    companyName: '',
    website: '',
    description: '',
    logo: '',
    industry: '',
    foundedDate: '',
    location: { city: '', state: '', country: '' },
    size: '',
    stage: '',
    fundingStage: '',
    mission: '',
    vision: '',
    values: [],
    tags: [],
    contactInfo: { email: '', phone: '', address: '' },
    socialMedia: { linkedin: '', twitter: '', facebook: '', instagram: '', github: '' },
    products: [],
    teamSize: 1,
    journey: {
      story: '',
      milestones: [],
      achievements: []
    }
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await startupApi.getMyProfile();
      const data = res.data;
      setProfile(data);
      
      // Populate form data
      setFormData({
        companyName: data.companyName || '',
        website: data.website || '',
        description: data.description || '',
        logo: data.logo || '',
        industry: data.industry || '',
        foundedDate: data.foundedDate ? new Date(data.foundedDate).toISOString().split('T')[0] : '',
        location: data.location || { city: '', state: '', country: '' },
        size: data.size || '',
        stage: data.stage || '',
        fundingStage: data.fundingStage || '',
        mission: data.mission || '',
        vision: data.vision || '',
        values: data.values || [],
        tags: data.tags || [],
        contactInfo: data.contactInfo || { email: '', phone: '', address: '' },
        socialMedia: data.socialMedia || { linkedin: '', twitter: '', facebook: '', instagram: '', github: '' },
        products: data.products || [],
        teamSize: data.teamSize || 1,
        journey: data.journey || { story: '', milestones: [], achievements: [] }
      });
    } catch (err) {
      console.error(err);
      const errorData = err.response?.data || {};
      const errorCode = errorData.code;
      
      // Handle 404 - profile doesn't exist yet, allow user to create one
      if (err.response?.status === 404) {
        // Profile doesn't exist yet, that's okay - user can create it
        setProfile(null);
        
        // Show helpful message if there's a suggestion
        if (errorData.suggestion) {
          console.warn('Profile not found:', errorData.suggestion);
        }
      } else if (err.response?.status === 403) {
        if (errorCode === 'INVALID_ROLE') {
          alert('You are not authorized to access this page. Only Startup users can manage startup profiles.');
        } else {
          alert(errorData.message || 'You do not have permission to access this profile.');
        }
      } else {
        const errorMessage = errorData.message || 'Failed to load profile';
        // Show suggestion if available
        if (errorData.suggestion) {
          alert(`${errorMessage}\n\n${errorData.suggestion}`);
        } else {
          alert(errorMessage);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleArrayChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value.split(',').map(v => v.trim()).filter(v => v) }));
  };

  const addProduct = () => {
    setFormData(prev => ({
      ...prev,
      products: [...prev.products, { name: '', description: '' }]
    }));
  };

  const removeProduct = (index) => {
    setFormData(prev => ({
      ...prev,
      products: prev.products.filter((_, i) => i !== index)
    }));
  };

  const updateProduct = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      products: prev.products.map((p, i) => i === index ? { ...p, [field]: value } : p)
    }));
  };

  const addMilestone = async () => {
    const title = prompt('Milestone Title:');
    if (!title) return;
    
    const description = prompt('Description (optional):') || '';
    const date = prompt('Date (YYYY-MM-DD):') || new Date().toISOString().split('T')[0];
    const type = prompt('Type (Launch/Funding/Partnership/Achievement/Milestone/Other):') || 'Milestone';
    
    try {
      await startupApi.addMilestone({ title, description, date, type });
      await fetchProfile();
    } catch (err) {
      console.error(err);
      alert('Failed to add milestone');
    }
  };

  const addAchievement = async () => {
    const title = prompt('Achievement Title:');
    if (!title) return;
    
    const description = prompt('Description (optional):') || '';
    const date = prompt('Date (YYYY-MM-DD, optional):') || '';
    
    try {
      await startupApi.addAchievement({ title, description, date: date || undefined });
      await fetchProfile();
    } catch (err) {
      console.error(err);
      alert('Failed to add achievement');
    }
  };

  const handleSaveAll = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await startupApi.saveAll(formData);
      alert('Profile saved successfully!');
      await fetchProfile();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await startupApi.updateProfile(formData);
      alert('Profile updated successfully!');
      await fetchProfile();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}>Loading...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <h1>Startup Profile</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            className={`btn ${activeTab === 'profile' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('profile')}
          >
            <Building2 size={16} /> Profile
          </button>
          <button
            className={`btn ${activeTab === 'journey' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('journey')}
          >
            <Award size={16} /> Journey
          </button>
        </div>
      </div>

      {activeTab === 'profile' && (
        <form onSubmit={handleSaveAll}>
          <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '2rem' }}>Company Information</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              <div className="input-group">
                <label>Company Name *</label>
                <input name="companyName" value={formData.companyName} onChange={handleChange} required />
              </div>
              
              <div className="input-group">
                <label>Website *</label>
                <input name="website" type="url" value={formData.website} onChange={handleChange} required />
              </div>
              
              <div className="input-group">
                <label>Industry</label>
                <input name="industry" value={formData.industry} onChange={handleChange} />
              </div>
              
              <div className="input-group">
                <label>Founded Date</label>
                <input name="foundedDate" type="date" value={formData.foundedDate} onChange={handleChange} />
              </div>
              
              <div className="input-group">
                <label>Company Size</label>
                <select name="size" value={formData.size} onChange={handleChange}>
                  <option value="">Select Size</option>
                  <option value="1-10">1-10</option>
                  <option value="11-50">11-50</option>
                  <option value="51-200">51-200</option>
                  <option value="201-500">201-500</option>
                  <option value="500+">500+</option>
                </select>
              </div>
              
              <div className="input-group">
                <label>Stage</label>
                <select name="stage" value={formData.stage} onChange={handleChange}>
                  <option value="">Select Stage</option>
                  <option value="Idea">Idea</option>
                  <option value="MVP">MVP</option>
                  <option value="Early Stage">Early Stage</option>
                  <option value="Growth">Growth</option>
                  <option value="Scale">Scale</option>
                  <option value="Mature">Mature</option>
                </select>
              </div>
              
              <div className="input-group">
                <label>Funding Stage</label>
                <select name="fundingStage" value={formData.fundingStage} onChange={handleChange}>
                  <option value="">Select Funding Stage</option>
                  <option value="Bootstrapped">Bootstrapped</option>
                  <option value="Pre-Seed">Pre-Seed</option>
                  <option value="Seed">Seed</option>
                  <option value="Series A">Series A</option>
                  <option value="Series B">Series B</option>
                  <option value="Series C+">Series C+</option>
                  <option value="IPO">IPO</option>
                </select>
              </div>
              
              <div className="input-group">
                <label>Team Size</label>
                <input name="teamSize" type="number" min="1" value={formData.teamSize} onChange={handleChange} />
              </div>
            </div>
            
            <div className="input-group" style={{ marginTop: '1.5rem' }}>
              <label>Description</label>
              <textarea name="description" value={formData.description} onChange={handleChange} rows={4} />
            </div>
            
            <div className="input-group">
              <label>Logo URL</label>
              <input name="logo" type="url" value={formData.logo} onChange={handleChange} placeholder="https://..." />
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '2rem' }}>Location</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
              <div className="input-group">
                <label>City</label>
                <input name="location.city" value={formData.location.city} onChange={handleChange} />
              </div>
              <div className="input-group">
                <label>State</label>
                <input name="location.state" value={formData.location.state} onChange={handleChange} />
              </div>
              <div className="input-group">
                <label>Country</label>
                <input name="location.country" value={formData.location.country} onChange={handleChange} />
              </div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '2rem' }}>Mission, Vision & Values</h2>
            <div className="input-group">
              <label>Mission</label>
              <textarea name="mission" value={formData.mission} onChange={handleChange} rows={3} />
            </div>
            <div className="input-group">
              <label>Vision</label>
              <textarea name="vision" value={formData.vision} onChange={handleChange} rows={3} />
            </div>
            <div className="input-group">
              <label>Values (comma separated)</label>
              <input 
                value={formData.values.join(', ')} 
                onChange={(e) => setFormData(prev => ({ ...prev, values: e.target.value.split(',').map(v => v.trim()).filter(v => v) }))} 
                placeholder="Innovation, Integrity, Excellence"
              />
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '2rem' }}>Contact Information</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
              <div className="input-group">
                <label>Email</label>
                <input name="contactInfo.email" type="email" value={formData.contactInfo.email} onChange={handleChange} />
              </div>
              <div className="input-group">
                <label>Phone</label>
                <input name="contactInfo.phone" value={formData.contactInfo.phone} onChange={handleChange} />
              </div>
              <div className="input-group">
                <label>Address</label>
                <input name="contactInfo.address" value={formData.contactInfo.address} onChange={handleChange} />
              </div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '2rem' }}>Social Media</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
              <div className="input-group">
                <label>LinkedIn</label>
                <input name="socialMedia.linkedin" type="url" value={formData.socialMedia.linkedin} onChange={handleChange} />
              </div>
              <div className="input-group">
                <label>Twitter</label>
                <input name="socialMedia.twitter" type="url" value={formData.socialMedia.twitter} onChange={handleChange} />
              </div>
              <div className="input-group">
                <label>Facebook</label>
                <input name="socialMedia.facebook" type="url" value={formData.socialMedia.facebook} onChange={handleChange} />
              </div>
              <div className="input-group">
                <label>Instagram</label>
                <input name="socialMedia.instagram" type="url" value={formData.socialMedia.instagram} onChange={handleChange} />
              </div>
              <div className="input-group">
                <label>GitHub</label>
                <input name="socialMedia.github" type="url" value={formData.socialMedia.github} onChange={handleChange} />
              </div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0 }}>Products</h2>
              <button type="button" className="btn btn-secondary" onClick={addProduct}>
                <Plus size={16} /> Add Product
              </button>
            </div>
            {formData.products.map((product, index) => (
              <div key={index} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'flex-start' }}>
                <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem' }}>
                  <input
                    placeholder="Product Name"
                    value={product.name}
                    onChange={(e) => updateProduct(index, 'name', e.target.value)}
                  />
                  <input
                    placeholder="Description"
                    value={product.description}
                    onChange={(e) => updateProduct(index, 'description', e.target.value)}
                  />
                </div>
                <button type="button" className="btn btn-secondary" onClick={() => removeProduct(index)}>
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>

          <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <div className="input-group">
              <label>Tags (comma separated)</label>
              <input 
                value={formData.tags.join(', ')} 
                onChange={(e) => handleArrayChange('tags', e.target.value)} 
                placeholder="Technology, SaaS, B2B"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={saving} style={{ width: '100%', padding: '1rem' }}>
            <Save size={20} /> {saving ? 'Saving...' : 'Save All'}
          </button>
        </form>
      )}

      {activeTab === 'journey' && (
        <div>
          <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <h2 style={{ marginBottom: '2rem' }}>Journey Story</h2>
            <div className="input-group">
              <label>Your Startup Journey</label>
              <textarea 
                name="journey.story" 
                value={formData.journey.story} 
                onChange={handleChange}
                rows={6}
                placeholder="Tell the story of your startup journey..."
              />
            </div>
            <button 
              type="button" 
              className="btn btn-primary" 
              onClick={async (e) => {
                e.preventDefault();
                setSaving(true);
                try {
                  await startupApi.updateJourney({ story: formData.journey.story });
                  alert('Journey story updated!');
                } catch (err) {
                  alert('Failed to update journey story');
                } finally {
                  setSaving(false);
                }
              }}
              style={{ marginTop: '1rem' }}
            >
              <Save size={16} /> Save Story
            </button>
          </div>

          <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ margin: 0 }}>Milestones</h2>
              <button type="button" className="btn btn-primary" onClick={addMilestone}>
                <Plus size={16} /> Add Milestone
              </button>
            </div>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {profile?.journey?.milestones?.map((milestone, index) => (
                <div key={index} className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(245, 201, 88, 0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ marginBottom: '0.5rem' }}>{milestone.title}</h3>
                      {milestone.description && <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{milestone.description}</p>}
                      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <span className="badge badge-success">{milestone.type}</span>
                        <span style={{ color: 'var(--text-muted)' }}>
                          {new Date(milestone.date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {(!profile?.journey?.milestones || profile.journey.milestones.length === 0) && (
                <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No milestones yet</p>
              )}
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ margin: 0 }}>Achievements</h2>
              <button type="button" className="btn btn-primary" onClick={addAchievement}>
                <Plus size={16} /> Add Achievement
              </button>
            </div>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {profile?.journey?.achievements?.map((achievement, index) => (
                <div key={index} className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(139, 95, 185, 0.05)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ marginBottom: '0.5rem' }}>{achievement.title}</h3>
                      {achievement.description && <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{achievement.description}</p>}
                      {achievement.date && (
                        <span style={{ color: 'var(--text-muted)' }}>
                          {new Date(achievement.date).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {(!profile?.journey?.achievements || profile.journey.achievements.length === 0) && (
                <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No achievements yet</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StartupProfile;

