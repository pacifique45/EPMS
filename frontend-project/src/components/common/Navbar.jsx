import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiUsers, FiBriefcase, FiDollarSign, FiBarChart2, FiLogOut, FiUser, FiHome } from 'react-icons/fi';
import toast from 'react-hot-toast';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const navItems = [
    { path: '/dashboard', name: 'Dashboard', icon: <FiHome className="w-5 h-5" /> },
    { path: '/employees', name: 'Employees', icon: <FiUsers className="w-5 h-5" /> },
    { path: '/departments', name: 'Departments', icon: <FiBriefcase className="w-5 h-5" /> },
    { path: '/salaries', name: 'Salaries', icon: <FiDollarSign className="w-5 h-5" /> },
    { path: '/reports', name: 'Reports', icon: <FiBarChart2 className="w-5 h-5" /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-800 to-blue-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-8">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <span className="text-xl font-bold">SmartPark EPMS</span>
            </Link>
            <div className="flex space-x-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-4 transition-all duration-200 ${
                    location.pathname === item.path
                      ? 'border-b-2 border-yellow-400 text-yellow-300'
                      : 'hover:text-yellow-300'
                  }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-blue-700 px-3 py-2 rounded-lg">
              <FiUser className="w-4 h-4" />
              <span className="text-sm font-medium">{user?.fullName || user?.username || 'User'}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition-all duration-200"
            >
              <FiLogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;