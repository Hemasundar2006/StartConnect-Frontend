import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { feedApi, startupApi } from '../api/endpoints';
import { Search, Building2, Users, Rss, Eye, User } from 'lucide-react';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('feed');
  const [posts, setPosts] = useState([]);
  const [startups, setStartups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (activeTab === 'feed') {
      fetchPosts();
    } else {
      fetchStartups();
    }
  }, [activeTab]);

  const fetchPosts = async (searchTerm = '') => {
    setLoading(true);
    try {
      const res = await feedApi.getPosts(1, 10, searchTerm);
      setPosts(res.data.posts);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStartups = async () => {
    setLoading(true);
    try {
      const res = await startupApi.list();
      setStartups(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (activeTab === 'feed') {
      fetchPosts(search);
    }
  };

  return (
    <div className="student-dashboard-container">
      <div className="page-header">
        <h1>Student Dashboard</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {activeTab === 'feed' && (
            <form onSubmit={handleSearch} style={{ position: 'relative', width: '300px' }}>
              <input 
                type="text" 
                placeholder="Search opportunities..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ paddingLeft: '2.5rem', margin: 0 }}
              />
              <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            </form>
          )}
          <button 
            className="btn btn-secondary"
            onClick={() => navigate('/student/profile')}
          >
            <User size={16} /> My Profile
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)' }}>
        <button 
          className={`btn ${activeTab === 'feed' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('feed')}
          style={{ borderRadius: '0.5rem 0.5rem 0 0', borderBottom: activeTab === 'feed' ? '2px solid var(--primary)' : 'none' }}
        >
          <Users size={16} /> Student Feed
        </button>
        <button 
          className={`btn ${activeTab === 'startups' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('startups')}
          style={{ borderRadius: '0.5rem 0.5rem 0 0', borderBottom: activeTab === 'startups' ? '2px solid var(--primary)' : 'none' }}
        >
          <Building2 size={16} /> Startup List
        </button>
      </div>

      {/* Feed Tab */}
      {activeTab === 'feed' && (
        <div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>
          ) : (
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              {posts.map(post => (
                <div key={post._id} className="glass-panel" style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{post.title}</h3>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        Posted by <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{post.authorId?.name || 'Unknown'}</span> • {new Date(post.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {post.tags?.map(tag => (
                        <span key={tag} className="badge badge-success">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <p style={{ lineHeight: '1.6', color: '#e2e8f0', whiteSpace: 'pre-wrap', marginBottom: post.images?.length > 0 ? '1rem' : '0' }}>{post.content}</p>
                  
                  {/* Display Images */}
                  {post.images && post.images.length > 0 && (
                    <div className={`post-image-gallery ${post.images.length === 1 ? 'single-image' : 'multiple-images'}`}>
                      {post.images.map((image, imgIndex) => {
                        // Handle relative URLs - construct full URL if needed
                        const imageUrl = image.url?.startsWith('http') 
                          ? image.url 
                          : `https://startconnect-backend.onrender.com${image.url}`;
                        
                        return (
                          <div key={imgIndex} className="post-image">
                            <img 
                              src={imageUrl} 
                              alt={`Post image ${imgIndex + 1}`}
                              onClick={() => window.open(imageUrl, '_blank')}
                              loading="lazy"
                            />
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
              {posts.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                  No posts found. Check back later!
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Startups Tab */}
      {activeTab === 'startups' && (
        <div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {startups.map(startup => (
                <div key={startup._id} className="glass-panel" style={{ padding: '1.5rem', position: 'relative' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <div style={{ 
                      width: '50px', 
                      height: '50px', 
                      borderRadius: '12px', 
                      background: 'rgba(245, 201, 88, 0.1)', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center' 
                    }}>
                      <Building2 size={24} color="var(--primary)" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{startup.companyName || startup.name}</h3>
                      {startup.website && (
                        <a 
                          href={startup.website} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          style={{ fontSize: '0.9rem', color: 'var(--primary)', textDecoration: 'none' }}
                        >
                          {startup.website}
                        </a>
                      )}
                    </div>
                  </div>
                  {startup.description && (
                    <p style={{ lineHeight: '1.6', color: '#e2e8f0', marginBottom: '1rem' }}>
                      {startup.description.length > 150 ? startup.description.substring(0, 150) + '...' : startup.description}
                    </p>
                  )}
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                    {startup.industry && (
                      <span className="badge badge-success">{startup.industry}</span>
                    )}
                    {startup.location && (
                      <span className="badge badge-warning">{startup.location}</span>
                    )}
                  </div>
                  <Link 
                    to={`/company/${startup._id || startup.userId}`}
                    className="btn btn-primary"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <Eye size={16} /> View Company
                  </Link>
                </div>
              ))}
              {startups.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                  No startups found.
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Mobile Floating Feed Button (Instagram Reel Style) */}
      <button
        className={`mobile-feed-button ${activeTab === 'feed' ? 'active' : ''}`}
        onClick={() => {
          setActiveTab('feed');
          // Scroll to top when switching to feed
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        aria-label="Student Feed"
      >
        <Rss size={28} color="white" strokeWidth={2.5} />
      </button>
    </div>
  );
};

export default StudentDashboard;

