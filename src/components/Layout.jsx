import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Rocket, Menu, X } from 'lucide-react';
import CursorAnimation from './CursorAnimation';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle body scroll lock when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('mobile-menu-open');
    } else {
      document.body.classList.remove('mobile-menu-open');
    }

    // Cleanup on unmount
    return () => {
      document.body.classList.remove('mobile-menu-open');
    };
  }, [isMobileMenuOpen]);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname.startsWith(path) ? 'active' : '';
  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <CursorAnimation />
      <nav className="glass-panel" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0, position: 'sticky', top: 0, zIndex: 100 }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem' }}>
          <Link 
            to={
              user?.role === 'Student' ? '/student' : 
              user?.role === 'Startup' ? '/startup' : 
              '/'
            } 
            style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <Rocket color="var(--primary)" />
            StartConnect
          </Link>
          
          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn mobile-only" 
            onClick={toggleMenu}
            style={{ display: 'none' }}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Nav */}
          <div className="desktop-only" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {/* Public Links - Only show if user is not logged in or not a Student/Startup */}
            {(!user || (user.role !== 'Student' && user.role !== 'Startup')) && (
              <>
                <Link to="/" className={`nav-link ${isActive('/') && location.pathname === '/' ? 'active' : ''}`}>Home</Link>
                <Link to="/services" className={`nav-link ${isActive('/services')}`}>Services</Link>
                <Link to="/about" className={`nav-link ${isActive('/about')}`}>About</Link>
                <Link to="/contact" className={`nav-link ${isActive('/contact')}`}>Contact</Link>
              </>
            )}

            {user ? (
              <>
                {/* For Students, show only Student Feed and My Profile */}
                {user.role === 'Student' ? (
                  <>
                    <Link to="/student" className={`nav-link ${isActive('/student')}`}>Student Feed</Link>
                    <Link to="/profile" className={`nav-link ${isActive('/profile')}`}>My Profile</Link>
                  </>
                ) : user.role === 'Startup' ? (
                  <>
                    {/* For Startups, show only Student Feed, Dashboard, and My Profile */}
                    <Link to="/feed" className={`nav-link ${isActive('/feed')}`}>Student Feed</Link>
                    <Link to="/startup" className={`nav-link ${isActive('/startup')}`}>Dashboard</Link>
                    <Link to="/profile" className={`nav-link ${isActive('/profile')}`}>My Profile</Link>
                  </>
                ) : (
                  <>
                    {/* For Admin and other roles, show feed and role-specific links */}
                    <Link to="/feed" className={`nav-link ${isActive('/feed')}`}>Student Feed</Link>
                    {user.role === 'Admin' && (
                       <Link to="/admin" className={`nav-link ${isActive('/admin')}`}>Admin Panel</Link>
                    )}
                    <Link to="/profile" className={`nav-link ${isActive('/profile')}`}>My Profile</Link>
                  </>
                )}
                <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>
                  <LogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link">Login</Link>
                <Link to="/register" className="btn btn-primary">Get Started</Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Nav Dropdown (Below Navbar) */}
        {isMobileMenuOpen && (
          <div className="mobile-menu-dropdown mobile-only">
             {/* Links List */}
             <div className="mobile-menu-links">
                {/* Public Links - Only show if user is not logged in or not a Student/Startup */}
                {(!user || (user.role !== 'Student' && user.role !== 'Startup')) && (
                  <>
                    <Link to="/" onClick={closeMenu} className={`mobile-nav-item slide-from-left ${isActive('/') && location.pathname === '/' ? 'active' : ''}`} style={{ animationDelay: '0.1s' }}>
                      Home
                    </Link>
                    <Link to="/services" onClick={closeMenu} className={`mobile-nav-item slide-from-right ${isActive('/services')}`} style={{ animationDelay: '0.2s' }}>
                      Services
                    </Link>
                    <Link to="/about" onClick={closeMenu} className={`mobile-nav-item slide-from-left ${isActive('/about')}`} style={{ animationDelay: '0.3s' }}>
                      About
                    </Link>
                    <Link to="/contact" onClick={closeMenu} className={`mobile-nav-item slide-from-right ${isActive('/contact')}`} style={{ animationDelay: '0.4s' }}>
                      Contact
                    </Link>
                  </>
                )}
                
                {user && (
                  <>
                    {user.role !== 'Student' && user.role !== 'Startup' && (
                      <div style={{ height: '1px', background: 'var(--glass-border)', margin: '1rem 0' }}></div>
                    )}
                    {/* For Students, show only Student Feed and My Profile */}
                    {user.role === 'Student' ? (
                      <>
                        <Link to="/student" onClick={closeMenu} className={`mobile-nav-item slide-from-left ${isActive('/student')}`} style={{ animationDelay: '0.1s' }}>Student Feed</Link>
                        <Link to="/profile" onClick={closeMenu} className={`mobile-nav-item slide-from-right ${isActive('/profile')}`} style={{ animationDelay: '0.2s' }}>My Profile</Link>
                      </>
                    ) : user.role === 'Startup' ? (
                      <>
                        {/* For Startups, show only Student Feed, Dashboard, and My Profile */}
                        <Link to="/feed" onClick={closeMenu} className={`mobile-nav-item slide-from-left ${isActive('/feed')}`} style={{ animationDelay: '0.1s' }}>Student Feed</Link>
                        <Link to="/startup" onClick={closeMenu} className={`mobile-nav-item slide-from-right ${isActive('/startup')}`} style={{ animationDelay: '0.2s' }}>Dashboard</Link>
                        <Link to="/profile" onClick={closeMenu} className={`mobile-nav-item slide-from-left ${isActive('/profile')}`} style={{ animationDelay: '0.3s' }}>My Profile</Link>
                      </>
                    ) : (
                      <>
                        {/* For Admin and other roles */}
                        <Link to="/feed" onClick={closeMenu} className={`mobile-nav-item slide-from-left ${isActive('/feed')}`} style={{ animationDelay: '0.5s' }}>Student Feed</Link>
                        {user.role === 'Admin' && (
                           <Link to="/admin" onClick={closeMenu} className={`mobile-nav-item slide-from-right ${isActive('/admin')}`} style={{ animationDelay: '0.6s' }}>Admin Panel</Link>
                        )}
                        <Link to="/profile" onClick={closeMenu} className={`mobile-nav-item slide-from-right ${isActive('/profile')}`} style={{ animationDelay: '0.7s' }}>My Profile</Link>
                      </>
                    )}
                  </>
                )}
             </div>

             {/* Footer Buttons */}
             <div className="mobile-menu-footer">
                {user ? (
                   <button onClick={handleLogout} className="btn btn-secondary slide-from-left" style={{ borderColor: '#ef4444', color: '#ef4444', animationDelay: '0.8s' }}>
                      <LogOut size={20} /> Logout
                   </button>
                ) : (
                   <>
                      <Link to="/login" onClick={closeMenu} className="btn btn-secondary slide-from-left" style={{ animationDelay: '0.8s' }}>
                        Login
                      </Link>
                      <Link to="/register" onClick={closeMenu} className="btn btn-primary slide-from-right" style={{ animationDelay: '0.9s' }}>
                        Get Started
                      </Link>
                   </>
                )}
             </div>
          </div>
        )}
      </nav>
      
      <main style={{ flex: 1, padding: '2rem 0' }}>
        <div className="container">
           <Outlet />
        </div>
      </main>
      
      <footer style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', borderTop: '1px solid var(--glass-border)' }}>
        © 2025 StartConnect. Linking Students to Innovation.
      </footer>
    </div>
  );
};

export default Layout;
