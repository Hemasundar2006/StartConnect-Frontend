import { useEffect, useState } from 'react';
import { adminApi } from '../api/endpoints';
import { CheckCircle, ShieldAlert, Building2, BarChart3, Search, Eye, Check, X } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('posts');
  const [pendingPosts, setPendingPosts] = useState([]);
  const [startups, setStartups] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ page: 1, limit: 10 });

  useEffect(() => {
    if (activeTab === 'posts') {
      fetchPending();
    } else if (activeTab === 'startups') {
      fetchStartups();
      fetchStatistics();
    }
  }, [activeTab, filters]);

  const fetchPending = async () => {
    try {
      const res = await adminApi.getPendingPosts();
      setPendingPosts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStartups = async () => {
    setLoading(true);
    try {
      // Build params object with only valid query parameters
      const params = {
        page: filters.page || 1,
        limit: filters.limit || 10,
        ...(searchTerm && { search: searchTerm }),
        ...(filters.stage && { stage: filters.stage }),
        ...(filters.fundingStage && { fundingStage: filters.fundingStage }),
        ...(filters.isVerified !== undefined && filters.isVerified !== '' && { isVerified: filters.isVerified })
      };
      
      const res = await adminApi.getAllStartups(params);
      // Handle both response formats: { startups: [...] } or [...]
      setStartups(res.data?.startups || res.data || []);
    } catch (err) {
      console.error('Error fetching startups:', err);
      setStartups([]);
      // Optionally show user-friendly error message
      if (err.response?.data?.message) {
        console.error('Error message:', err.response.data.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchStatistics = async () => {
    try {
      const res = await adminApi.getStartupStatistics();
      setStatistics(res.data || null);
    } catch (err) {
      console.error('Error fetching statistics:', err);
      setStatistics(null);
      // Handle error gracefully - statistics are not critical
      if (err.response?.data?.message) {
        console.error('Error message:', err.response.data.message);
      }
    }
  };

  const handleApprove = async (postId) => {
    try {
      await adminApi.approvePost(postId);
      await adminApi.logModeration({
        postId,
        action: 'APPROVE_POST',
        details: 'Manual approval by admin'
      });
      setPendingPosts(pendingPosts.filter(p => p._id !== postId));
    } catch (err) {
      console.error(err);
      alert('Failed to approve');
    }
  };

  const handleVerify = async (startupId, isVerified) => {
    try {
      await adminApi.updateVerification(startupId, { isDomainVerified: isVerified });
      await fetchStartups();
      alert('Verification status updated');
    } catch (err) {
      console.error(err);
      alert('Failed to update verification');
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Admin Console</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            className={`btn ${activeTab === 'posts' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('posts')}
          >
            <ShieldAlert size={16} /> Post Moderation
          </button>
          <button
            className={`btn ${activeTab === 'startups' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('startups')}
          >
            <Building2 size={16} /> Startup Management
          </button>
        </div>
      </div>

      {activeTab === 'posts' && (
        <div>
          <h2>Pending Approvals ({pendingPosts.length})</h2>
          
          <div className="card-grid" style={{ gridTemplateColumns: '1fr' }}>
            {pendingPosts.map(post => (
              <div key={post._id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '2rem' }}>
                <div style={{ flex: 1 }}>
                  <h3>{post.title}</h3>
                  <p style={{ color: 'var(--text-muted)' }}>By: {post.authorId?.name || 'Unknown'} ({post.authorId?.email})</p>
                  <p style={{ marginTop: '0.5rem', whiteSpace: 'pre-wrap' }}>{post.content}</p>
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                    {post.tags.map(tag => <span key={tag} className="badge badge-warning">{tag}</span>)}
                  </div>
                </div>
                <button className="btn btn-primary" onClick={() => handleApprove(post._id)} style={{ background: 'var(--success)', minWidth: '120px' }}>
                  <CheckCircle size={18} /> Approve
                </button>
              </div>
            ))}
            {pendingPosts.length === 0 && (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', border: '1px dashed var(--glass-border)', borderRadius: '1rem' }}>
                No pending posts to review.
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'startups' && (
        <div>
          {statistics && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
              <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                  {statistics.overview?.total || 0}
                </div>
                <div style={{ color: 'var(--text-muted)' }}>Total Startups</div>
              </div>
              <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--success)', marginBottom: '0.5rem' }}>
                  {statistics.overview?.verified || 0}
                </div>
                <div style={{ color: 'var(--text-muted)' }}>Verified</div>
              </div>
              <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
                  {statistics.overview?.unverified || 0}
                </div>
                <div style={{ color: 'var(--text-muted)' }}>Unverified</div>
              </div>
              <div className="glass-panel" style={{ padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                  {statistics.overview?.recentRegistrations || 0}
                </div>
                <div style={{ color: 'var(--text-muted)' }}>Recent (30 days)</div>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
              <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="Search startups..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && fetchStartups()}
                style={{ paddingLeft: '2.5rem', width: '100%' }}
              />
            </div>
            <button className="btn btn-primary" onClick={fetchStartups}>
              <Search size={16} /> Search
            </button>
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>
            ) : (
              startups.map(startup => (
                <div key={startup._id} className="glass-panel" style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '2rem' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                        <h3 style={{ margin: 0 }}>{startup.companyName}</h3>
                        {startup.isDomainVerified ? (
                          <span className="badge badge-success">Verified</span>
                        ) : (
                          <span className="badge badge-warning">Unverified</span>
                        )}
                      </div>
                      <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                        {startup.userId?.email} • {startup.industry || 'N/A'} • {startup.stage || 'N/A'}
                      </p>
                      {startup.description && (
                        <p style={{ marginBottom: '0.5rem' }}>{startup.description.substring(0, 150)}...</p>
                      )}
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {startup.fundingStage && <span className="badge">{startup.fundingStage}</span>}
                        {startup.size && <span className="badge">{startup.size}</span>}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
                      <button
                        className="btn btn-secondary"
                        onClick={() => handleVerify(startup._id, !startup.isDomainVerified)}
                        style={{ minWidth: '120px' }}
                      >
                        {startup.isDomainVerified ? <X size={16} /> : <Check size={16} />}
                        {startup.isDomainVerified ? 'Unverify' : 'Verify'}
                      </button>
                      <button
                        className="btn btn-primary"
                        onClick={async () => {
                          try {
                            const res = await adminApi.getStartupDetails(startup._id);
                            const details = res.data;
                            alert(`Details:\nPosts: ${details.postsCount || 0}\nMilestones: ${details.milestonesCount || 0}\nAchievements: ${details.achievementsCount || 0}`);
                          } catch (err) {
                            alert('Failed to load details');
                          }
                        }}
                        style={{ minWidth: '120px' }}
                      >
                        <Eye size={16} /> View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
            {!loading && startups.length === 0 && (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                No startups found.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
