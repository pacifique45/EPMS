import React from 'react';
import RegisterForm from '../components/auth/RegisterForm';

function RegisterPage() {
  return (
    <div className="h-screen flex items-center justify-center p-4 overflow-hidden relative">
      {/* Animated Moving Mixed Colors Background */}
      <div className="absolute inset-0 animate-move-bg">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"></div>
      </div>
      
      {/* Card Container */}
      <div className="w-full max-w-md relative z-10">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/30 p-5">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;