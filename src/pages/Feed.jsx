import React, { useEffect, useState } from 'react';
import { feedApi } from '../api/endpoints';
import { Search } from 'lucide-react';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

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

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPosts(search);
  };

  return (
    <div>
      <div className="page-header">
        <h1>Innovation Feed</h1>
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
      </div>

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
                 <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {post.tags.map(tag => (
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
  );
};

export default Feed;
