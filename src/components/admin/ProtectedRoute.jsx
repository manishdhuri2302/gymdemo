import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    // Redirect admin to login page if no active session is found
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
