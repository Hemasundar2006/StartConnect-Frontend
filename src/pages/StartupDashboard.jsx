import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { startupApi } from '../api/endpoints';
import { Plus, Users, Send, Settings } from 'lucide-react';

const StartupDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('post');
  
  // Post State
  const [postData, setPostData] = useState({ title: '', content: '', tags: '' });
  
  // Invite State
  const [inviteEmail, setInviteEmail] = useState('');

  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      await startupApi.createPost({
        ...postData,
        tags: postData.tags.split(',').map(t => t.trim())
      });
      alert('Post created successfully!');
      setPostData({ title: '', content: '', tags: '' });
    } catch (err) {
      console.error(err);
      alert('Error creating post');
    }
  };

  const handleInvite = async (e) => {
    e.preventDefault();
    try {
      await startupApi.inviteMember(inviteEmail);
      alert('Invite sent!');
      setInviteEmail('');
    } catch (err) {
      console.error(err);
      alert('Error sending invite');
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Startup Dashboard</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            className={`btn ${activeTab === 'post' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('post')}
          >
            <Plus size={16} /> New Post
          </button>
          <button 
            className={`btn ${activeTab === 'team' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('team')}
          >
            <Users size={16} /> Team
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => navigate('/startup/profile')}
          >
            <Settings size={16} /> Profile
          </button>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        {activeTab === 'post' ? (
          <div>
            <h2>Create New Opportunity</h2>
            <form onSubmit={handleCreatePost}>
               <div className="input-group">
                 <label>Title</label>
                 <input value={postData.title} onChange={e => setPostData({...postData, title: e.target.value})} required placeholder="e.g. Seeking Frontend Interns" />
               </div>
               <div className="input-group">
                 <label>Description</label>
                 <textarea value={postData.content} onChange={e => setPostData({...postData, content: e.target.value})} required rows={5} placeholder="Describe the role or update..." />
               </div>
               <div className="input-group">
                 <label>Tags (comma separated)</label>
                 <input value={postData.tags} onChange={e => setPostData({...postData, tags: e.target.value})} placeholder="Internship, React, Remote" />
               </div>
               <button type="submit" className="btn btn-primary"><Send size={16} /> Publish Post</button>
            </form>
          </div>
        ) : (
          <div>
             <h2>Team Management</h2>
             <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>Invite new members to join your startup's team.</p>
             <form onSubmit={handleInvite} style={{ maxWidth: '500px' }}>
                <div className="input-group">
                  <label>Member Email</label>
                  <input type="email" value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} required placeholder="colleague@example.com" />
                </div>
                <button type="submit" className="btn btn-primary">Send Invitation</button>
             </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default StartupDashboard;
