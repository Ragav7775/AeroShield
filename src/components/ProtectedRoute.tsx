import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const location = useLocation();
  const isVerified = sessionStorage.getItem('isAdminVerified') === 'true';

  if (!isVerified) {
    return <Navigate to="/verification" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};
