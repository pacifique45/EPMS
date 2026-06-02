import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  DollarSign, 
  FileText, 
  Settings,
  LogOut,
  Menu,
  X,
  Car,
  Calendar,
  BarChart3,
  User,
  Camera,
  Mail,
  Phone,
  MapPin,
  ChevronDown,
  Activity,
  Clock,
  TrendingUp
} from 'lucide-react';
import toast from 'react-hot-toast';

function DashboardPage() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const fileInputRef = useRef(null);

  // User data
  const [user, setUser] = useState({
    name: 'Admin User',
    email: 'admin@smartpark.com',
    role: 'Super Admin',
    department: 'IT',
    phone: '+1 234 567 8900',
    location: 'New York, USA',
    joinDate: 'January 2024'
  });

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully!');
    navigate('/login');
  };

  const handleProfileImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      
      // Check file type
      if (!file.type.startsWith('image/')) {
        toast.error('Please upload an image file');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target.result);
        localStorage.setItem('profileImage', e.target.result);
        toast.success('Profile picture updated successfully!');
      };
      reader.readAsDataURL(file);
    }
    setProfileDropdownOpen(false);
  };

  // Load saved profile image on mount
  React.useEffect(() => {
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
      setProfileImage(savedImage);
    }
  }, []);

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', active: true },
    { name: 'Employee', icon: Users, path: '/employees' },
    { name: 'Department', icon: Building2, path: '/departments' },
    { name: 'Salary', icon: DollarSign, path: '/salaries' },
    { name: 'Reports', icon: FileText, path: '/reports' },
    { name: 'Parking Spots', icon: Car, path: '/parking-spots' },
    { name: 'Bookings', icon: Calendar, path: '/bookings' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  const stats = [
    { title: 'Total Parking Spots', value: '24', change: '+2', changeType: 'increase', color: 'bg-blue-500', icon: Car },
    { title: 'Available Spots', value: '12', change: '-3', changeType: 'decrease', color: 'bg-green-500', icon: Activity },
    { title: 'Active Bookings', value: '8', change: '+5', changeType: 'increase', color: 'bg-purple-500', icon: Calendar },
    { title: 'Total Employees', value: '156', change: '+12', changeType: 'increase', color: 'bg-orange-500', icon: Users },
    { title: 'Departments', value: '8', change: '0', changeType: 'neutral', color: 'bg-pink-500', icon: Building2 },
    { title: 'Monthly Salary', value: '$45.2K', change: '+5.2%', changeType: 'increase', color: 'bg-indigo-500', icon: DollarSign },
  ];

  const recentActivities = [
    { id: 1, user: 'John Doe', action: 'Booked Parking Spot A12', time: '5 minutes ago', type: 'booking', avatar: 'JD' },
    { id: 2, user: 'Sarah Smith', action: 'Generated Monthly Report', time: '1 hour ago', type: 'report', avatar: 'SS' },
    { id: 3, user: 'Mike Johnson', action: 'Updated Employee Records', time: '3 hours ago', type: 'employee', avatar: 'MJ' },
    { id: 4, user: 'Emma Wilson', action: 'Processed Salaries', time: '5 hours ago', type: 'salary', avatar: 'EW' },
    { id: 5, user: 'Admin', action: 'Added New Parking Spot', time: '1 day ago', type: 'parking', avatar: 'AD' },
  ];

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gray-900 dark:bg-gray-950 text-white transition-all duration-300 flex flex-col`}>
        <div className="p-4 flex items-center justify-between border-b border-gray-700">
          <div className={`${sidebarOpen ? 'block' : 'hidden'} font-bold text-xl`}>
            SmartPark EPMS
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 rounded hover:bg-gray-800"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        
        <nav className="flex-1 mt-6">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`w-full flex items-center px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition-colors ${
                item.active ? 'bg-gray-800 text-white' : ''
              }`}
              onClick={() => navigate(item.path)}
            >
              <item.icon size={20} />
              <span className={`${sidebarOpen ? 'ml-3' : 'hidden'} transition-all`}>
                {item.name}
              </span>
            </button>
          ))}
        </nav>
        
        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-white rounded transition-colors"
          >
            <LogOut size={20} />
            <span className={`${sidebarOpen ? 'ml-3' : 'hidden'}`}>Logout</span>
          </button>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header with Profile Dropdown */}
        <header className="bg-white dark:bg-gray-800 shadow-sm">
          <div className="px-6 py-4 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Dashboard</h1>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Welcome back, {user.name}!</p>
            </div>
            
            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-3 focus:outline-none"
              >
                <div className="relative">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="w-10 h-10 rounded-full object-cover border-2 border-blue-500"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                      {user.name.charAt(0)}
                    </div>
                  )}
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold text-gray-800 dark:text-white">{user.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{user.role}</p>
                </div>
                <ChevronDown size={16} className="text-gray-500" />
              </button>
              
              {/* Dropdown Menu */}
              {profileDropdownOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-10"
                    onClick={() => setProfileDropdownOpen(false)}
                  ></div>
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg z-20 border border-gray-200 dark:border-gray-700">
                    {/* Profile Header */}
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                      <div className="flex items-center gap-3">
                        <div className="relative group">
                          {profileImage ? (
                            <img
                              src={profileImage}
                              alt="Profile"
                              className="w-16 h-16 rounded-full object-cover"
                            />
                          ) : (
                            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-semibold">
                              {user.name.charAt(0)}
                            </div>
                          )}
                          <button
                            onClick={() => fileInputRef.current.click()}
                            className="absolute bottom-0 right-0 p-1 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors"
                          >
                            <Camera size={12} className="text-white" />
                          </button>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleProfileImageUpload}
                            className="hidden"
                          />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800 dark:text-white">{user.name}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{user.role}</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* User Info */}
                    <div className="p-4 space-y-3 border-b border-gray-200 dark:border-gray-700">
                      <div className="flex items-center gap-3 text-sm">
                        <Mail size={16} className="text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-300">{user.email}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Phone size={16} className="text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-300">{user.phone}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <MapPin size={16} className="text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-300">{user.location}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Clock size={16} className="text-gray-400" />
                        <span className="text-gray-600 dark:text-gray-300">Joined {user.joinDate}</span>
                      </div>
                    </div>
                    
                    {/* Actions */}
                    <div className="p-2">
                      <button
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          navigate('/settings');
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        <User size={16} />
                        View Profile
                      </button>
                      <button
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          navigate('/settings');
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        <Settings size={16} />
                        Account Settings
                      </button>
                      <hr className="my-2 border-gray-200 dark:border-gray-700" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <LogOut size={16} />
                        Sign Out
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>
        
        {/* Stats Grid */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <stat.icon size={20} className="text-gray-400" />
                  <span className={`text-xs font-semibold ${
                    stat.changeType === 'increase' ? 'text-green-600' : 
                    stat.changeType === 'decrease' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white">{stat.value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{stat.title}</p>
                <div className={`h-1 w-full ${stat.color} rounded-full mt-3 opacity-50`}></div>
              </div>
            ))}
          </div>
          
          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
              <div className="p-4 border-b dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Recent Activity</h2>
              </div>
              <div className="p-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 mb-4 last:mb-0">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-semibold">
                      {activity.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800 dark:text-white">{activity.user}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{activity.action}</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Quick Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
              <div className="p-4 border-b dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Quick Actions</h2>
              </div>
              <div className="p-4 grid grid-cols-2 gap-4">
                <button 
                  onClick={() => navigate('/employees')}
                  className="bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-700 dark:text-blue-400 p-4 rounded-lg transition-colors"
                >
                  <Users className="mx-auto mb-2" size={24} />
                  <p className="text-sm font-semibold">Add Employee</p>
                </button>
                <button 
                  onClick={() => navigate('/parking-spots')}
                  className="bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30 text-green-700 dark:text-green-400 p-4 rounded-lg transition-colors"
                >
                  <Car className="mx-auto mb-2" size={24} />
                  <p className="text-sm font-semibold">Add Parking Spot</p>
                </button>
                <button 
                  onClick={() => navigate('/salaries')}
                  className="bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/30 text-purple-700 dark:text-purple-400 p-4 rounded-lg transition-colors"
                >
                  <DollarSign className="mx-auto mb-2" size={24} />
                  <p className="text-sm font-semibold">Process Salary</p>
                </button>
                <button 
                  onClick={() => navigate('/reports')}
                  className="bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/30 text-orange-700 dark:text-orange-400 p-4 rounded-lg transition-colors"
                >
                  <FileText className="mx-auto mb-2" size={24} />
                  <p className="text-sm font-semibold">Generate Report</p>
                </button>
              </div>
            </div>
          </div>
          
          {/* Parking Overview */}
          <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow">
            <div className="p-4 border-b dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Parking Overview</h2>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">24</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Total Spots</p>
                </div>
                <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">12</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Available</p>
                </div>
                <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-2xl font-bold text-red-600 dark:text-red-400">8</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Occupied</p>
                </div>
                <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">4</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Reserved</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;