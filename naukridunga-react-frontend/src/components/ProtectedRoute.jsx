// ProtectedRoute.jsx

import React from 'react';
import { Navigate } from 'react-router-dom';

const Spinner = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur z-50">
    <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const ProtectedRoute = ({ children, isAuthenticated, isLoading }) => {
  if (isLoading) {
    return <Spinner />;
  }
  if (!isAuthenticated) {
    return <Navigate to="/auth" />;
  }
  return children;
};

export default ProtectedRoute;
