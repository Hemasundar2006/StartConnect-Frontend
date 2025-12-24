import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Register from './pages/Register';
import Feed from './pages/Feed';
import StartupDashboard from './pages/StartupDashboard';
import StartupProfile from './pages/StartupProfile';
import StudentDashboard from './pages/StudentDashboard';
import StudentProfile from './pages/StudentProfile';
import StudentView from './pages/StudentView';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import CompanyDisplay from './pages/CompanyDisplay';
import AcceptInvitation from './pages/AcceptInvitation';
import VerifyEmail from './pages/VerifyEmail';
import WelcomeEmailPreview from './pages/WelcomeEmailPreview';
import InvitationEmailPreview from './pages/InvitationEmailPreview';
import TeamChatPage from './pages/TeamChatPage';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="contact" element={<Contact />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="company/:id" element={<CompanyDisplay />} />
            <Route path="accept-invitation" element={<AcceptInvitation />} />
            <Route path="verify-email" element={<VerifyEmail />} />
            <Route path="email-preview/welcome" element={<WelcomeEmailPreview />} />
            <Route path="email-preview/invitation" element={<InvitationEmailPreview />} />
            
            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="feed" element={<Feed />} />
              <Route path="profile" element={<Profile />} />
              <Route path="students/:id" element={<StudentView />} />
              <Route path="team-chat/:teamId?" element={<TeamChatPage />} />
            </Route>

            {/* Role Specific */}
            <Route element={<ProtectedRoute roles={['Student']} />}>
              <Route path="student" element={<StudentDashboard />} />
              <Route path="student/profile" element={<StudentProfile />} />
            </Route>
            
            <Route element={<ProtectedRoute roles={['Startup']} />}>
              <Route path="startup" element={<StartupDashboard />} />
              <Route path="startup/profile" element={<StartupProfile />} />
            </Route>
            
            <Route element={<ProtectedRoute roles={['Admin']} />}>
              <Route path="admin" element={<AdminDashboard />} />
            </Route>

            <Route path="*" element={<div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-muted)' }}><h1>404</h1><p>Page not found</p></div>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
