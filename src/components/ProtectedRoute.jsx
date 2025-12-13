import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ roles }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh', color: 'var(--text-muted)' }}>
            Loading authentication...
        </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user.role)) {
    console.warn(`User role ${user.role} not authorized for this route (required: ${roles.join(', ')})`);
    return <Navigate to="/feed" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
