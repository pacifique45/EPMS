import React from 'react';
import { Navigate } from 'react-router-dom';
import AuthController from '../../../controllers/AuthController';

function PrivateRoute({ children }) {
  const isAuthenticated = AuthController.isAuthenticated();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

export default PrivateRoute;