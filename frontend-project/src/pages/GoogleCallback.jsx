import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

function GoogleCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    // Get the code from URL
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    const error = urlParams.get('error');

    if (error) {
      toast.error('Google login cancelled or failed');
      navigate('/login');
      return;
    }

    if (code) {
      // Here you would normally send the code to your backend
      // For demo purposes, simulate successful login
      setTimeout(() => {
        const mockGoogleUser = {
          id: 'google_' + Date.now(),
          username: 'google_user',
          email: 'user@gmail.com',
          fullName: 'Google User',
          provider: 'google'
        };
        
        localStorage.setItem('token', 'google-token-' + Date.now());
        localStorage.setItem('user', JSON.stringify(mockGoogleUser));
        
        toast.success('Google login successful!');
        navigate('/dashboard');
      }, 1000);
    } else {
      toast.error('Invalid Google callback');
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="text-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"></div>
          </div>
        </div>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Processing Google Login</h2>
        <p className="text-sm text-gray-500">Please wait while we verify your account...</p>
      </div>
    </div>
  );
}

export default GoogleCallback;