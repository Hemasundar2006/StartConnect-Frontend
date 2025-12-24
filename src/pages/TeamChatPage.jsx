import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import TeamChat from '../components/TeamChat';
import { useAuth } from '../context/AuthContext';
import { startupApi } from '../api/endpoints';

/**
 * Example page showing how to use TeamChat component
 * 
 * Usage:
 * 1. Navigate to /team-chat/:teamId (where teamId is your team's ID)
 * 2. Or use TeamChat component directly: <TeamChat teamId="your-team-id" />
 * 
 * For startups, the teamId is typically the startup's _id or team._id
 */
const TeamChatPage = () => {
  const { teamId: paramTeamId } = useParams();
  const { user } = useAuth();
  const [teamId, setTeamId] = useState(paramTeamId || '');
  const [startupProfile, setStartupProfile] = useState(null);
  const [loading, setLoading] = useState(false);

  // If user is a startup, try to get their team ID
  useEffect(() => {
    const fetchStartupProfile = async () => {
      if (user?.role === 'Startup' && !paramTeamId) {
        setLoading(true);
        try {
          const response = await startupApi.getMyProfile();
          const profile = response.data;
          // Team ID might be in profile._id or profile.team?._id
          // Adjust based on your backend structure
          if (profile?._id) {
            setTeamId(profile._id);
            setStartupProfile(profile);
          }
        } catch (error) {
          console.error('Failed to fetch startup profile:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchStartupProfile();
  }, [user, paramTeamId]);

  if (loading) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <p>Loading team information...</p>
        </div>
      </div>
    );
  }

  if (!teamId) {
    return (
      <div className="container">
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <h2>Team Chat</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
            {user?.role === 'Startup' 
              ? 'Unable to find your team. Please ensure you have a startup profile set up.'
              : 'Please provide a team ID to start chatting.'}
          </p>
          {!paramTeamId && (
            <div style={{ marginTop: '2rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                Enter Team ID:
              </label>
              <input
                type="text"
                value={teamId}
                onChange={(e) => setTeamId(e.target.value)}
                placeholder="Enter team ID"
                style={{ 
                  width: '100%', 
                  maxWidth: '400px',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--glass-border)',
                  background: 'rgba(15, 23, 42, 0.6)',
                  color: 'var(--text-main)'
                }}
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Team Chat</h1>
        {startupProfile && (
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            {startupProfile.companyName || 'Team Chat'}
          </p>
        )}
      </div>
      
      <TeamChat teamId={teamId} />
    </div>
  );
};

export default TeamChatPage;

