import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { studentApi } from '../api/endpoints';
import { User, GraduationCap, Briefcase, Code, Star, MapPin, Phone, Mail, Calendar, School, Award, Trophy, FileCheck, Globe, Linkedin, Github, ExternalLink } from 'lucide-react';

const StudentView = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudent();
  }, [id]);

  const fetchStudent = async () => {
    try {
      const res = await studentApi.getStudentById(id);
      setStudent(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to load student profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}>Loading...</div>;
  }

  if (!student) {
    return <div style={{ textAlign: 'center', padding: '4rem' }}>Student profile not found</div>;
  }

  return (
    <div>
      {/* Hero Section */}
      <div className="glass-panel" style={{ padding: '3rem', marginBottom: '2rem', textAlign: 'center' }}>
        {student.profilePicture ? (
          <img 
            src={student.profilePicture} 
            alt={student.userId?.name} 
            style={{ 
              width: '120px', 
              height: '120px', 
              borderRadius: '50%', 
              marginBottom: '1.5rem',
              objectFit: 'cover',
              border: '3px solid var(--primary)'
            }} 
          />
        ) : (
          <div style={{ 
            width: '120px', 
            height: '120px', 
            borderRadius: '50%', 
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))', 
            margin: '0 auto 1.5rem', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center' 
          }}>
            <User size={48} color="white" />
          </div>
        )}
        <h1 style={{ marginBottom: '0.5rem' }}>{student.userId?.name}</h1>
        {student.bio && (
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto' }}>
            {student.bio}
          </p>
        )}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1.5rem', flexWrap: 'wrap' }}>
          {student.socialMedia?.linkedin && (
            <a href={student.socialMedia.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>
              <Linkedin size={20} />
            </a>
          )}
          {student.socialMedia?.github && (
            <a href={student.socialMedia.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>
              <Github size={20} />
            </a>
          )}
          {student.socialMedia?.portfolio && (
            <a href={student.socialMedia.portfolio} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>
              <Globe size={20} />
            </a>
          )}
          {student.resumeUrl && (
            <a href={student.resumeUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {/* Academic Information */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <GraduationCap size={24} color="var(--primary)" /> Academic
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {student.schoolName && (
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>School</div>
                <div style={{ color: 'var(--text-muted)' }}>{student.schoolName}</div>
              </div>
            )}
            {student.major && (
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Major</div>
                <div style={{ color: 'var(--text-muted)' }}>{student.major}</div>
              </div>
            )}
            {student.yearOfStudy && (
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Year</div>
                <div style={{ color: 'var(--text-muted)' }}>{student.yearOfStudy}</div>
              </div>
            )}
            {student.gpa && (
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>GPA</div>
                <div style={{ color: 'var(--text-muted)' }}>{student.gpa}</div>
              </div>
            )}
            {student.graduationDate && (
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Graduation</div>
                <div style={{ color: 'var(--text-muted)' }}>
                  {new Date(student.graduationDate).toLocaleDateString()}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Contact & Location */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MapPin size={24} color="var(--primary)" /> Contact
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {student.location && (student.location.city || student.location.country) && (
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Location</div>
                <div style={{ color: 'var(--text-muted)' }}>
                  {[student.location.city, student.location.state, student.location.country].filter(Boolean).join(', ')}
                </div>
              </div>
            )}
            {student.phone && (
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Phone</div>
                <div style={{ color: 'var(--text-muted)' }}>{student.phone}</div>
              </div>
            )}
            {student.schoolEmail && (
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>School Email</div>
                <div style={{ color: 'var(--text-muted)' }}>{student.schoolEmail}</div>
              </div>
            )}
            {student.availability && (
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Availability</div>
                <span className={`badge ${student.availability === 'Available' ? 'badge-success' : 'badge-warning'}`}>
                  {student.availability}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Career Goals */}
        {(student.careerGoals || student.lookingFor?.length > 0) && (
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Career Goals</h2>
            {student.careerGoals && (
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '1rem' }}>
                {student.careerGoals}
              </p>
            )}
            {student.lookingFor && student.lookingFor.length > 0 && (
              <div>
                <div style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Looking For:</div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {student.lookingFor.map((item, index) => (
                    <span key={index} className="badge badge-success">{item}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Education */}
      {student.education && student.education.length > 0 && (
        <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <School size={24} color="var(--primary)" /> Education
          </h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {student.education.map((edu, index) => (
              <div key={index} style={{ padding: '1.5rem', background: 'rgba(245, 201, 88, 0.05)', borderRadius: '0.5rem', borderLeft: '3px solid var(--primary)' }}>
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
          </div>
        </div>
      )}

      {/* Experience */}
      {student.experience && student.experience.length > 0 && (
        <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Briefcase size={24} color="var(--primary)" /> Experience
          </h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {student.experience.map((exp, index) => (
              <div key={index} style={{ padding: '1.5rem', background: 'rgba(139, 95, 185, 0.05)', borderRadius: '0.5rem', borderLeft: '3px solid var(--secondary)' }}>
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
          </div>
        </div>
      )}

      {/* Projects */}
      {student.projects && student.projects.length > 0 && (
        <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Code size={24} color="var(--primary)" /> Projects
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {student.projects.map((project, index) => (
              <div key={index} style={{ padding: '1.5rem', background: 'rgba(245, 201, 88, 0.05)', borderRadius: '0.5rem' }}>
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
                  {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontSize: '0.9rem', textDecoration: 'none' }}>View Project →</a>}
                  {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontSize: '0.9rem', textDecoration: 'none' }}>GitHub →</a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {student.skills && student.skills.length > 0 && (
        <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Star size={24} color="var(--primary)" /> Skills
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
            {student.skills.map((skill, index) => (
              <div key={index} style={{ padding: '1rem', background: 'rgba(139, 95, 185, 0.05)', borderRadius: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <h3 style={{ margin: 0 }}>{skill.name}</h3>
                  <span className="badge badge-success">{skill.level}</span>
                </div>
                <span className="badge">{skill.category}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {student.languages && student.languages.length > 0 && (
        <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Languages</h2>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {student.languages.map((lang, index) => (
              <div key={index} className="badge badge-success" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                {lang.name} ({lang.proficiency})
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {student.certifications && student.certifications.length > 0 && (
        <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileCheck size={24} color="var(--primary)" /> Certifications
          </h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {student.certifications.map((cert, index) => (
              <div key={index} style={{ padding: '1rem', background: 'rgba(245, 201, 88, 0.05)', borderRadius: '0.5rem' }}>
                <h3 style={{ marginBottom: '0.5rem' }}>{cert.name}</h3>
                {cert.issuer && <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Issued by: {cert.issuer}</p>}
                {cert.issueDate && <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Issued: {new Date(cert.issueDate).toLocaleDateString()}</p>}
                {cert.credentialUrl && (
                  <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontSize: '0.9rem' }}>
                    View Credential →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Awards */}
      {student.awards && student.awards.length > 0 && (
        <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem' }}>
          <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Trophy size={24} color="var(--primary)" /> Awards
          </h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {student.awards.map((award, index) => (
              <div key={index} style={{ padding: '1rem', background: 'rgba(139, 95, 185, 0.05)', borderRadius: '0.5rem' }}>
                <h3 style={{ marginBottom: '0.5rem' }}>{award.title}</h3>
                {award.description && <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{award.description}</p>}
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  {award.issuer && <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Issued by: {award.issuer}</span>}
                  {award.date && <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{new Date(award.date).toLocaleDateString()}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tags */}
      {student.tags && student.tags.length > 0 && (
        <div style={{ marginTop: '2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {student.tags.map((tag, index) => (
            <span key={index} className="badge badge-success">{tag}</span>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentView;

