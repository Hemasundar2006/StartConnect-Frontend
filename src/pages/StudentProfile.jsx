import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { studentApi } from '../api/endpoints';
import { Save, User, GraduationCap, Briefcase, Code, Award, Star, Plus, X, MapPin, Phone, Mail, Calendar, School, Trophy, FileCheck } from 'lucide-react';

const StudentProfile = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('personal');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    bio: '',
    dateOfBirth: '',
    phone: '',
    location: { city: '', state: '', country: '' },
    profilePicture: '',
    schoolEmail: '',
    schoolName: '',
    studentId: '',
    major: '',
    yearOfStudy: '',
    graduationDate: '',
    gpa: '',
    education: [],
    experience: [],
    projects: [],
    skills: [],
    interests: [],
    careerGoals: '',
    lookingFor: [],
    socialMedia: { linkedin: '', github: '', portfolio: '', twitter: '', personalWebsite: '' },
    languages: [],
    certifications: [],
    awards: [],
    availability: 'Available',
    resumeUrl: '',
    tags: []
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await studentApi.getMyProfile();
      const data = res.data;
      setProfile(data);
      
      // Populate form data
      if (data) {
        setFormData({
          bio: data.bio || '',
          dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth).toISOString().split('T')[0] : '',
          phone: data.phone || '',
          location: data.location || { city: '', state: '', country: '' },
          profilePicture: data.profilePicture || '',
          schoolEmail: data.schoolEmail || '',
          schoolName: data.schoolName || '',
          studentId: data.studentId || '',
          major: data.major || '',
          yearOfStudy: data.yearOfStudy || '',
          graduationDate: data.graduationDate ? new Date(data.graduationDate).toISOString().split('T')[0] : '',
          gpa: data.gpa || '',
          education: data.education || [],
          experience: data.experience || [],
          projects: data.projects || [],
          skills: data.skills || [],
          interests: data.interests || [],
          careerGoals: data.careerGoals || '',
          lookingFor: data.lookingFor || [],
          socialMedia: data.socialMedia || { linkedin: '', github: '', portfolio: '', twitter: '', personalWebsite: '' },
          languages: data.languages || [],
          certifications: data.certifications || [],
          awards: data.awards || [],
          availability: data.availability || 'Available',
          resumeUrl: data.resumeUrl || '',
          tags: data.tags || []
        });
      }
    } catch (err) {
      console.error('Error fetching student profile:', err);
      // Profile might not exist yet, that's okay - user can create one
      if (err.response?.status === 404) {
        // Profile doesn't exist yet - this is expected for new users
        console.log('Profile not found - user can create one');
      } else if (err.response?.data?.message) {
        console.error('Error message:', err.response.data.message);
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

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (profile) {
        await studentApi.updateProfile(formData);
      } else {
        await studentApi.createProfile(formData);
      }
      alert('Profile saved successfully!');
      await fetchProfile();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  const addEducation = async () => {
    const institution = prompt('Institution Name:');
    if (!institution) return;
    
    const degree = prompt('Degree (optional):') || '';
    const fieldOfStudy = prompt('Field of Study (optional):') || '';
    const startDate = prompt('Start Date (YYYY-MM-DD, optional):') || '';
    const endDate = prompt('End Date (YYYY-MM-DD, optional):') || '';
    const isCurrent = prompt('Is this current? (yes/no):')?.toLowerCase() === 'yes';
    const description = prompt('Description (optional):') || '';
    
    try {
      await studentApi.addEducation({
        institution,
        degree: degree || undefined,
        fieldOfStudy: fieldOfStudy || undefined,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
        isCurrent,
        description: description || undefined
      });
      await fetchProfile();
    } catch (err) {
      alert('Failed to add education');
    }
  };

  const addExperience = async () => {
    const title = prompt('Job Title:');
    if (!title) return;
    
    const company = prompt('Company (optional):') || '';
    const location = prompt('Location (optional):') || '';
    const startDate = prompt('Start Date (YYYY-MM-DD, optional):') || '';
    const endDate = prompt('End Date (YYYY-MM-DD, optional):') || '';
    const isCurrent = prompt('Is this current? (yes/no):')?.toLowerCase() === 'yes';
    const description = prompt('Description (optional):') || '';
    
    try {
      await studentApi.addExperience({
        title,
        company: company || undefined,
        location: location || undefined,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
        isCurrent,
        description: description || undefined
      });
      await fetchProfile();
    } catch (err) {
      alert('Failed to add experience');
    }
  };

  const addProject = async () => {
    const name = prompt('Project Name:');
    if (!name) return;
    
    const description = prompt('Description (optional):') || '';
    const technologies = prompt('Technologies (comma separated, optional):') || '';
    const startDate = prompt('Start Date (YYYY-MM-DD, optional):') || '';
    const endDate = prompt('End Date (YYYY-MM-DD, optional):') || '';
    const url = prompt('Project URL (optional):') || '';
    const githubUrl = prompt('GitHub URL (optional):') || '';
    
    try {
      await studentApi.addProject({
        name,
        description: description || undefined,
        technologies: technologies ? technologies.split(',').map(t => t.trim()) : undefined,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
        url: url || undefined,
        githubUrl: githubUrl || undefined
      });
      await fetchProfile();
    } catch (err) {
      alert('Failed to add project');
    }
  };

  const addSkill = async () => {
    const name = prompt('Skill Name:');
    if (!name) return;
    
    const level = prompt('Level (Beginner/Intermediate/Advanced/Expert):') || 'Intermediate';
    const category = prompt('Category (Technical/Soft Skills/Language/Other):') || 'Technical';
    
    try {
      await studentApi.addSkill({
        name,
        level,
        category
      });
      await fetchProfile();
    } catch (err) {
      alert('Failed to add skill');
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}>Loading...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <h1>Student Profile</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            className={`btn ${activeTab === 'personal' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('personal')}
          >
            <User size={16} /> Personal
          </button>
          <button
            className={`btn ${activeTab === 'academic' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('academic')}
          >
            <GraduationCap size={16} /> Academic
          </button>
          <button
            className={`btn ${activeTab === 'experience' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('experience')}
          >
            <Briefcase size={16} /> Experience
          </button>
          <button
            className={`btn ${activeTab === 'projects' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('projects')}
          >
            <Code size={16} /> Projects
          </button>
          <button
            className={`btn ${activeTab === 'skills' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('skills')}
          >
            <Star size={16} /> Skills
          </button>
        </div>
      </div>

      <form onSubmit={handleSave}>
        {/* Personal Information Tab */}
        {activeTab === 'personal' && (
          <div>
            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <h2 style={{ marginBottom: '2rem' }}>Personal Information</h2>
              
              <div className="input-group">
                <label>Profile Picture URL</label>
                <input name="profilePicture" type="url" value={formData.profilePicture} onChange={handleChange} placeholder="https://..." />
              </div>
              
              <div className="input-group">
                <label>Bio</label>
                <textarea name="bio" value={formData.bio} onChange={handleChange} rows={4} placeholder="Tell us about yourself..." />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                <div className="input-group">
                  <label>Date of Birth</label>
                  <input name="dateOfBirth" type="date" value={formData.dateOfBirth} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label>Phone</label>
                  <input name="phone" type="tel" value={formData.phone} onChange={handleChange} />
                </div>
              </div>
              
              <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Location</h3>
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
              <h2 style={{ marginBottom: '2rem' }}>Social Media & Links</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <div className="input-group">
                  <label>LinkedIn</label>
                  <input name="socialMedia.linkedin" type="url" value={formData.socialMedia.linkedin} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label>GitHub</label>
                  <input name="socialMedia.github" type="url" value={formData.socialMedia.github} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label>Portfolio</label>
                  <input name="socialMedia.portfolio" type="url" value={formData.socialMedia.portfolio} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label>Twitter</label>
                  <input name="socialMedia.twitter" type="url" value={formData.socialMedia.twitter} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label>Personal Website</label>
                  <input name="socialMedia.personalWebsite" type="url" value={formData.socialMedia.personalWebsite} onChange={handleChange} />
                </div>
              </div>
              <div className="input-group" style={{ marginTop: '1.5rem' }}>
                <label>Resume/CV URL</label>
                <input name="resumeUrl" type="url" value={formData.resumeUrl} onChange={handleChange} placeholder="https://..." />
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <h2 style={{ marginBottom: '2rem' }}>Career Goals & Interests</h2>
              <div className="input-group">
                <label>Career Goals</label>
                <textarea name="careerGoals" value={formData.careerGoals} onChange={handleChange} rows={4} placeholder="What are your career aspirations?" />
              </div>
              <div className="input-group">
                <label>Interests (comma separated)</label>
                <input 
                  value={formData.interests.join(', ')} 
                  onChange={(e) => handleArrayChange('interests', e.target.value)} 
                  placeholder="Technology, AI, Startups, etc."
                />
              </div>
              <div className="input-group">
                <label>Looking For</label>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                  {['Internship', 'Full-time', 'Part-time', 'Freelance', 'Startup Opportunity', 'Mentorship'].map(option => (
                    <label key={option} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={formData.lookingFor.includes(option)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFormData(prev => ({ ...prev, lookingFor: [...prev.lookingFor, option] }));
                          } else {
                            setFormData(prev => ({ ...prev, lookingFor: prev.lookingFor.filter(item => item !== option) }));
                          }
                        }}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="input-group">
                <label>Availability</label>
                <select name="availability" value={formData.availability} onChange={handleChange}>
                  <option value="Available">Available</option>
                  <option value="Busy">Busy</option>
                  <option value="Not Available">Not Available</option>
                </select>
              </div>
              <div className="input-group">
                <label>Tags (comma separated)</label>
                <input 
                  value={formData.tags.join(', ')} 
                  onChange={(e) => handleArrayChange('tags', e.target.value)} 
                  placeholder="React, Node.js, Python, etc."
                />
              </div>
            </div>
          </div>
        )}

        {/* Academic Information Tab */}
        {activeTab === 'academic' && (
          <div>
            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <h2 style={{ marginBottom: '2rem' }}>Academic Information</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <div className="input-group">
                  <label>School Name</label>
                  <input name="schoolName" value={formData.schoolName} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label>School Email</label>
                  <input name="schoolEmail" type="email" value={formData.schoolEmail} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label>Student ID</label>
                  <input name="studentId" value={formData.studentId} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label>Major</label>
                  <input name="major" value={formData.major} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label>Year of Study</label>
                  <select name="yearOfStudy" value={formData.yearOfStudy} onChange={handleChange}>
                    <option value="">Select Year</option>
                    <option value="Freshman">Freshman</option>
                    <option value="Sophomore">Sophomore</option>
                    <option value="Junior">Junior</option>
                    <option value="Senior">Senior</option>
                    <option value="Graduate">Graduate</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>GPA</label>
                  <input name="gpa" type="number" min="0" max="4.0" step="0.01" value={formData.gpa} onChange={handleChange} />
                </div>
                <div className="input-group">
                  <label>Graduation Date</label>
                  <input name="graduationDate" type="date" value={formData.graduationDate} onChange={handleChange} />
                </div>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ margin: 0 }}>Education History</h2>
                <button type="button" className="btn btn-primary" onClick={addEducation}>
                  <Plus size={16} /> Add Education
                </button>
              </div>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {profile?.education?.map((edu, index) => (
                  <div key={index} className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(245, 201, 88, 0.05)' }}>
                    <h3 style={{ marginBottom: '0.5rem' }}>{edu.institution}</h3>
                    {edu.degree && <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{edu.degree} {edu.fieldOfStudy && `in ${edu.fieldOfStudy}`}</p>}
                    {edu.description && <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{edu.description}</p>}
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      {edu.startDate && <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        {new Date(edu.startDate).toLocaleDateString()} - {edu.isCurrent ? 'Present' : edu.endDate ? new Date(edu.endDate).toLocaleDateString() : ''}
                      </span>}
                      {edu.isCurrent && <span className="badge badge-success">Current</span>}
                    </div>
                  </div>
                ))}
                {(!profile?.education || profile.education.length === 0) && (
                  <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No education entries yet</p>
                )}
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <h2 style={{ marginBottom: '2rem' }}>Languages</h2>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {formData.languages.map((lang, index) => (
                  <div key={index} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <input
                      placeholder="Language"
                      value={lang.name}
                      onChange={(e) => {
                        const newLangs = [...formData.languages];
                        newLangs[index] = { ...lang, name: e.target.value };
                        setFormData(prev => ({ ...prev, languages: newLangs }));
                      }}
                      style={{ flex: 1 }}
                    />
                    <select
                      value={lang.proficiency || 'Conversational'}
                      onChange={(e) => {
                        const newLangs = [...formData.languages];
                        newLangs[index] = { ...lang, proficiency: e.target.value };
                        setFormData(prev => ({ ...prev, languages: newLangs }));
                      }}
                    >
                      <option value="Basic">Basic</option>
                      <option value="Conversational">Conversational</option>
                      <option value="Fluent">Fluent</option>
                      <option value="Native">Native</option>
                    </select>
                    <button type="button" className="btn btn-secondary" onClick={() => {
                      setFormData(prev => ({ ...prev, languages: prev.languages.filter((_, i) => i !== index) }));
                    }}>
                      <X size={16} />
                    </button>
                  </div>
                ))}
                <button type="button" className="btn btn-secondary" onClick={() => {
                  setFormData(prev => ({ ...prev, languages: [...prev.languages, { name: '', proficiency: 'Conversational' }] }));
                }}>
                  <Plus size={16} /> Add Language
                </button>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <h2 style={{ marginBottom: '2rem' }}>Certifications</h2>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {formData.certifications.map((cert, index) => (
                  <div key={index} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr auto', gap: '1rem', alignItems: 'center' }}>
                    <input placeholder="Certification Name" value={cert.name} onChange={(e) => {
                      const newCerts = [...formData.certifications];
                      newCerts[index] = { ...cert, name: e.target.value };
                      setFormData(prev => ({ ...prev, certifications: newCerts }));
                    }} />
                    <input placeholder="Issuer" value={cert.issuer || ''} onChange={(e) => {
                      const newCerts = [...formData.certifications];
                      newCerts[index] = { ...cert, issuer: e.target.value };
                      setFormData(prev => ({ ...prev, certifications: newCerts }));
                    }} />
                    <input type="date" placeholder="Issue Date" value={cert.issueDate ? new Date(cert.issueDate).toISOString().split('T')[0] : ''} onChange={(e) => {
                      const newCerts = [...formData.certifications];
                      newCerts[index] = { ...cert, issueDate: e.target.value };
                      setFormData(prev => ({ ...prev, certifications: newCerts }));
                    }} />
                    <input type="url" placeholder="Credential URL" value={cert.credentialUrl || ''} onChange={(e) => {
                      const newCerts = [...formData.certifications];
                      newCerts[index] = { ...cert, credentialUrl: e.target.value };
                      setFormData(prev => ({ ...prev, certifications: newCerts }));
                    }} />
                    <button type="button" className="btn btn-secondary" onClick={() => {
                      setFormData(prev => ({ ...prev, certifications: prev.certifications.filter((_, i) => i !== index) }));
                    }}>
                      <X size={16} />
                    </button>
                  </div>
                ))}
                <button type="button" className="btn btn-secondary" onClick={() => {
                  setFormData(prev => ({ ...prev, certifications: [...prev.certifications, { name: '', issuer: '', issueDate: '', credentialUrl: '' }] }));
                }}>
                  <Plus size={16} /> Add Certification
                </button>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <h2 style={{ marginBottom: '2rem' }}>Awards</h2>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {formData.awards.map((award, index) => (
                  <div key={index} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: '1rem', alignItems: 'center' }}>
                    <input placeholder="Award Title" value={award.title} onChange={(e) => {
                      const newAwards = [...formData.awards];
                      newAwards[index] = { ...award, title: e.target.value };
                      setFormData(prev => ({ ...prev, awards: newAwards }));
                    }} />
                    <input placeholder="Issuer" value={award.issuer || ''} onChange={(e) => {
                      const newAwards = [...formData.awards];
                      newAwards[index] = { ...award, issuer: e.target.value };
                      setFormData(prev => ({ ...prev, awards: newAwards }));
                    }} />
                    <input type="date" placeholder="Date" value={award.date ? new Date(award.date).toISOString().split('T')[0] : ''} onChange={(e) => {
                      const newAwards = [...formData.awards];
                      newAwards[index] = { ...award, date: e.target.value };
                      setFormData(prev => ({ ...prev, awards: newAwards }));
                    }} />
                    <button type="button" className="btn btn-secondary" onClick={() => {
                      setFormData(prev => ({ ...prev, awards: prev.awards.filter((_, i) => i !== index) }));
                    }}>
                      <X size={16} />
                    </button>
                  </div>
                ))}
                <button type="button" className="btn btn-secondary" onClick={() => {
                  setFormData(prev => ({ ...prev, awards: [...prev.awards, { title: '', issuer: '', date: '' }] }));
                }}>
                  <Plus size={16} /> Add Award
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Experience Tab */}
        {activeTab === 'experience' && (
          <div>
            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ margin: 0 }}>Work Experience</h2>
                <button type="button" className="btn btn-primary" onClick={addExperience}>
                  <Plus size={16} /> Add Experience
                </button>
              </div>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {profile?.experience?.map((exp, index) => (
                  <div key={index} className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(139, 95, 185, 0.05)' }}>
                    <h3 style={{ marginBottom: '0.5rem' }}>{exp.title}</h3>
                    {exp.company && <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{exp.company} {exp.location && `• ${exp.location}`}</p>}
                    {exp.description && <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{exp.description}</p>}
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      {exp.startDate && <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        {new Date(exp.startDate).toLocaleDateString()} - {exp.isCurrent ? 'Present' : exp.endDate ? new Date(exp.endDate).toLocaleDateString() : ''}
                      </span>}
                      {exp.isCurrent && <span className="badge badge-success">Current</span>}
                    </div>
                  </div>
                ))}
                {(!profile?.experience || profile.experience.length === 0) && (
                  <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No experience entries yet</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div>
            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ margin: 0 }}>Projects</h2>
                <button type="button" className="btn btn-primary" onClick={addProject}>
                  <Plus size={16} /> Add Project
                </button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {profile?.projects?.map((project, index) => (
                  <div key={index} className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(245, 201, 88, 0.05)' }}>
                    <h3 style={{ marginBottom: '0.5rem' }}>{project.name}</h3>
                    {project.description && <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{project.description}</p>}
                    {project.technologies && project.technologies.length > 0 && (
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                        {project.technologies.map(tech => (
                          <span key={tech} className="badge badge-success">{tech}</span>
                        ))}
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontSize: '0.9rem' }}>View Project</a>}
                      {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontSize: '0.9rem' }}>GitHub</a>}
                    </div>
                  </div>
                ))}
                {(!profile?.projects || profile.projects.length === 0) && (
                  <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem', gridColumn: '1/-1' }}>No projects yet</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === 'skills' && (
          <div>
            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ margin: 0 }}>Skills</h2>
                <button type="button" className="btn btn-primary" onClick={addSkill}>
                  <Plus size={16} /> Add Skill
                </button>
              </div>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {profile?.skills?.map((skill, index) => (
                  <div key={index} className="glass-panel" style={{ padding: '1rem', background: 'rgba(139, 95, 185, 0.05)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <h3 style={{ margin: 0, marginBottom: '0.25rem' }}>{skill.name}</h3>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <span className="badge badge-success">{skill.level}</span>
                          <span className="badge">{skill.category}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {(!profile?.skills || profile.skills.length === 0) && (
                  <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No skills added yet</p>
                )}
              </div>
            </div>
          </div>
        )}

        <button type="submit" className="btn btn-primary" disabled={saving} style={{ width: '100%', padding: '1rem', marginTop: '2rem' }}>
          <Save size={20} /> {saving ? 'Saving...' : 'Save Profile'}
        </button>
      </form>
    </div>
  );
};

export default StudentProfile;

