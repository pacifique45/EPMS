import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, UserPlus, User, Lock, Shield, CheckCircle, XCircle, ArrowRight, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

function RegisterForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    fullName: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!formData.username || !formData.password || !formData.confirmPassword) {
      toast.error('Please fill in all required fields');
      return false;
    }
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return false;
    }
    
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return false;
    }
    
    if (formData.username.length < 3) {
      toast.error('Username must be at least 3 characters');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    
    const dataToSend = {
      username: formData.username.trim(),
      password: formData.password,
      fullName: formData.fullName || ''
    };
    
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', dataToSend, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (response.data.success) {
        toast.success('Registration successful! Please login with your credentials.');
        
        // Clear form after successful registration
        setFormData({
          username: '',
          password: '',
          confirmPassword: '',
          fullName: ''
        });
        
        // Redirect to login page after 2 seconds
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      }
    } catch (error) {
      console.error('Registration error:', error);
      
      if (error.response?.data?.error) {
        toast.error(error.response.data.error);
      } else if (error.code === 'ERR_NETWORK') {
        toast.error('Cannot connect to server. Make sure backend is running on port 5000');
      } else {
        toast.error('Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2.5">
      {/* Header */}
      <div className="text-center mb-1">
        <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl shadow-lg mb-1">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <h3 className="text-md font-semibold text-gray-800">Create Account</h3>
        <p className="text-xs text-gray-500">Join SmartPark EPMS</p>
      </div>

      {/* Full Name Field */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-0.5">
          Full Name <span className="text-gray-400 text-xs font-normal">(Optional)</span>
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <User className="h-3.5 w-3.5 text-gray-400" />
          </div>
          <input
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            className="block w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400"
            placeholder="Enter your full name"
          />
        </div>
      </div>

      {/* Username Field */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-0.5">
          Username <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <User className="h-3.5 w-3.5 text-gray-400" />
          </div>
          <input
            name="username"
            type="text"
            required
            value={formData.username}
            onChange={handleChange}
            className="block w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400"
            placeholder="Choose a username (min 3 characters)"
          />
        </div>
        {formData.username && formData.username.length < 3 && (
          <p className="text-xs text-red-500 mt-0.5">Username must be at least 3 characters</p>
        )}
      </div>

      {/* Password Field */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-0.5">
          Password <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Lock className="h-3.5 w-3.5 text-gray-400" />
          </div>
          <input
            name="password"
            type={showPassword ? 'text' : 'password'}
            required
            value={formData.password}
            onChange={handleChange}
            className="block w-full pl-8 pr-8 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400"
            placeholder="Create a password (min 6 characters)"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
          >
            {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Confirm Password Field */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-0.5">
          Confirm Password <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Shield className="h-3.5 w-3.5 text-gray-400" />
          </div>
          <input
            name="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            required
            value={formData.confirmPassword}
            onChange={handleChange}
            className="block w-full pl-8 pr-8 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50/50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400"
            placeholder="Confirm your password"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
          >
            {showConfirmPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          </button>
        </div>
        {formData.confirmPassword && formData.password !== formData.confirmPassword && (
          <p className="text-xs text-red-500 mt-0.5 flex items-center gap-1">
            <XCircle className="h-3 w-3" /> Passwords do not match
          </p>
        )}
        {formData.confirmPassword && formData.password === formData.confirmPassword && formData.password !== '' && (
          <p className="text-xs text-green-500 mt-0.5 flex items-center gap-1">
            <CheckCircle className="h-3 w-3" /> Passwords match
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="relative w-full py-1.5 text-sm text-white font-semibold rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 shadow-md disabled:opacity-50 disabled:cursor-not-allowed mt-1"
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <svg className="animate-spin h-3.5 w-3.5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="ml-1">Creating account...</span>
          </div>
        ) : (
          <div className="flex items-center justify-center">
            <UserPlus className="h-3.5 w-3.5 mr-1" />
            Create Account
            <ArrowRight className="h-3 w-3 ml-1" />
          </div>
        )}
      </button>

      {/* Divider */}
      <div className="relative py-1">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="px-3 bg-white text-gray-500">Already have an account?</span>
        </div>
      </div>

      {/* Login Link */}
      <div className="text-center">
        <button
          type="button"
          onClick={() => navigate('/login')}
          className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
        >
          Sign in to existing account →
        </button>
      </div>

      {/* Terms */}
      <div className="text-center text-xs text-gray-400">
        By creating an account, you agree to our{' '}
        <a href="#" className="text-blue-600 hover:text-blue-700">Terms</a> and{' '}
        <a href="#" className="text-blue-600 hover:text-blue-700">Privacy Policy</a>
      </div>
    </form>
  );
}

export default RegisterForm;