import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User as UserIcon, BadgeCheck } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect students to student profile page
    if (user?.role === 'Student') {
      navigate('/student/profile');
      return;
    }
    // Redirect startups to startup profile page
    if (user?.role === 'Startup') {
      navigate('/startup/profile');
      return;
    }
  }, [user, navigate]);

  if (!user) return <div style={{ textAlign: 'center', padding: '5rem' }}>Loading profile...</div>;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
        <div style={{ width: '100px', height: '100px', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', borderRadius: '50%', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 25px rgba(245, 201, 88, 0.5)' }}>
          <UserIcon size={48} color="white" />
        </div>
        
        <h1 style={{ marginBottom: '0.5rem' }}>{user.name}</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>{user.email}</p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
          <span className="badge" style={{ background: 'rgba(245, 201, 88, 0.2)', color: 'var(--primary)', fontSize: '1rem', padding: '0.5rem 1rem', border: '1px solid rgba(245, 201, 88, 0.3)' }}>
             {user.role} Account
          </span>
          {user.isVerified && (
            <span className="badge badge-success" style={{ fontSize: '1rem', padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BadgeCheck size={16} /> Verified Badge
            </span>
          )}
        </div>

        <div style={{ marginTop: '3rem', borderTop: '1px solid var(--glass-border)', paddingTop: '2rem', textAlign: 'left' }}>
           <h3 style={{ marginBottom: '1rem' }}>Account Information</h3>
           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
             <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Member Since</div>
                <div>{new Date(user.createdAt).toLocaleDateString()}</div>
             </div>
             {user.startupProfileId && (
               <div className="glass-panel" style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Startup ID</div>
                  <div style={{ fontFamily: 'monospace' }}>{user.startupProfileId}</div>
               </div>
             )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
