import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  Database, 
  Save,
  RefreshCw,
  Eye,
  EyeOff,
  Trash2,
  Download,
  AlertCircle,
  ArrowLeft,
  Moon,
  Sun,
  Monitor,
  Type
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

function SettingsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [saving, setSaving] = useState(false);

  // Profile Settings
  const [profile, setProfile] = useState({
    fullName: 'Admin User',
    email: 'admin@smartpark.com',
    username: 'admin',
    phone: '+1 234 567 8900',
    role: 'Super Admin',
    department: 'IT',
    bio: 'System Administrator at SmartPark EPMS'
  });

  // Security Settings
  const [security, setSecurity] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactorAuth: false,
    sessionTimeout: '30'
  });

  // Notification Settings
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    salaryAlerts: true,
    bookingAlerts: true,
    employeeAlerts: false,
    reportAlerts: true,
    systemUpdates: true
  });

  // Appearance Settings
  const [appearance, setAppearance] = useState({
    theme: 'light',
    sidebarCollapsed: false,
    fontSize: 'medium',
    animations: true,
    compactMode: false
  });

  // System Settings
  const [system, setSystem] = useState({
    companyName: 'SmartPark EPMS',
    timezone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY',
    currency: 'USD',
    language: 'English'
  });

  // Backup Settings
  const [backup, setBackup] = useState({
    autoBackup: true,
    backupFrequency: 'weekly',
    backupTime: '00:00',
    retentionDays: '30'
  });

  // Load saved preferences on component mount
  useEffect(() => {
    // Load theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
      setAppearance(prev => ({ ...prev, theme: 'dark' }));
    } else if (savedTheme === 'light') {
      document.documentElement.classList.remove('dark');
      setAppearance(prev => ({ ...prev, theme: 'light' }));
    } else if (savedTheme === 'system') {
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      setAppearance(prev => ({ ...prev, theme: 'system' }));
    }

    // Load font size
    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize === 'small') {
      document.documentElement.style.fontSize = '14px';
      setAppearance(prev => ({ ...prev, fontSize: 'small' }));
    } else if (savedFontSize === 'large') {
      document.documentElement.style.fontSize = '18px';
      setAppearance(prev => ({ ...prev, fontSize: 'large' }));
    } else {
      document.documentElement.style.fontSize = '16px';
      setAppearance(prev => ({ ...prev, fontSize: 'medium' }));
    }

    // Load compact mode
    const savedCompactMode = localStorage.getItem('compactMode');
    if (savedCompactMode === 'true') {
      document.body.classList.add('compact-mode');
      setAppearance(prev => ({ ...prev, compactMode: true }));
    }

    // Load animations setting
    const savedAnimations = localStorage.getItem('animations');
    if (savedAnimations === 'false') {
      document.body.classList.add('disable-animations');
      setAppearance(prev => ({ ...prev, animations: false }));
    }
  }, []);

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      toast.success('Profile updated successfully!');
      setSaving(false);
    }, 1000);
  };

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    if (security.newPassword !== security.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    if (security.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setSaving(true);
    setTimeout(() => {
      toast.success('Password changed successfully!');
      setSecurity({ ...security, currentPassword: '', newPassword: '', confirmPassword: '' });
      setSaving(false);
    }, 1000);
  };

  const handleExportData = () => {
    const data = {
      profile,
      notifications,
      appearance,
      system,
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartpark-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Data exported successfully!');
  };

  const handleClearCache = () => {
    if (window.confirm('Are you sure you want to clear all cache? This will log you out.')) {
      localStorage.clear();
      sessionStorage.clear();
      toast.success('Cache cleared! Please login again.');
      setTimeout(() => window.location.reload(), 1500);
    }
  };

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'appearance', name: 'Appearance', icon: Palette },
    { id: 'system', name: 'System', icon: Settings },
    { id: 'backup', name: 'Backup', icon: Database },
  ];

  return (
    <div className="p-6">
      {/* Header with Back Button */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Settings</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your account and system preferences</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:w-64">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                  activeTab === tab.id 
                    ? 'bg-blue-50 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <tab.icon size={20} />
                <span className="font-medium">{tab.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            {/* Profile Settings */}
            {activeTab === 'profile' && (
              <form onSubmit={handleProfileUpdate} className="p-6">
                <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">Profile Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                    <input
                      type="text"
                      value={profile.fullName}
                      onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Username</label>
                    <input
                      type="text"
                      value={profile.username}
                      onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Role</label>
                    <input
                      type="text"
                      value={profile.role}
                      disabled
                      className="w-full px-3 py-2 border rounded-lg bg-gray-50 dark:bg-gray-600 dark:text-gray-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Department</label>
                    <select
                      value={profile.department}
                      onChange={(e) => setProfile({ ...profile, department: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    >
                      <option>IT</option>
                      <option>HR</option>
                      <option>Finance</option>
                      <option>Operations</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Bio</label>
                    <textarea
                      rows="3"
                      value={profile.bio}
                      onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                </div>
                <div className="flex justify-end mt-6">
                  <button
                    type="submit"
                    disabled={saving}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2"
                  >
                    <Save size={18} />
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">Security Settings</h2>
                
                <form onSubmit={handlePasswordUpdate} className="mb-8 pb-8 border-b dark:border-gray-700">
                  <h3 className="text-lg font-medium mb-4 text-gray-800 dark:text-white">Change Password</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Current Password</label>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={security.currentPassword}
                        onChange={(e) => setSecurity({ ...security, currentPassword: e.target.value })}
                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">New Password</label>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={security.newPassword}
                        onChange={(e) => setSecurity({ ...security, newPassword: e.target.value })}
                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Confirm New Password</label>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={security.confirmPassword}
                        onChange={(e) => setSecurity({ ...security, confirmPassword: e.target.value })}
                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        required
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 flex items-center gap-1"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      {showPassword ? 'Hide Password' : 'Show Password'}
                    </button>
                  </div>
                  <div className="flex justify-end mt-6">
                    <button
                      type="submit"
                      disabled={saving}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
                    >
                      Update Password
                    </button>
                  </div>
                </form>

                <div className="mb-8 pb-8 border-b dark:border-gray-700">
                  <h3 className="text-lg font-medium mb-4 text-gray-800 dark:text-white">Two-Factor Authentication</h3>
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div>
                      <p className="font-medium dark:text-white">Enable 2FA</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Add an extra layer of security to your account</p>
                    </div>
                    <button
                      onClick={() => {
                        setSecurity({ ...security, twoFactorAuth: !security.twoFactorAuth });
                        toast.success(security.twoFactorAuth ? '2FA disabled' : '2FA enabled');
                      }}
                      className={`px-4 py-2 rounded-lg ${
                        security.twoFactorAuth ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-600 hover:bg-gray-700'
                      } text-white`}
                    >
                      {security.twoFactorAuth ? 'Enabled' : 'Enable'}
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-4 text-gray-800 dark:text-white">Session Management</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Session Timeout (minutes)</label>
                    <select
                      value={security.sessionTimeout}
                      onChange={(e) => setSecurity({ ...security, sessionTimeout: e.target.value })}
                      className="px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    >
                      <option>15</option>
                      <option>30</option>
                      <option>60</option>
                      <option>120</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === 'notifications' && (
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">Notification Preferences</h2>
                <div className="space-y-4">
                  {Object.entries(notifications).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div>
                        <p className="font-medium capitalize dark:text-white">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Receive {key.replace(/([A-Z])/g, ' $1').toLowerCase()} notifications
                        </p>
                      </div>
                      <button
                        onClick={() => setNotifications({ ...notifications, [key]: !value })}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          value ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            value ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end mt-6">
                  <button
                    onClick={() => toast.success('Notification preferences saved!')}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
                  >
                    Save Preferences
                  </button>
                </div>
              </div>
            )}

            {/* Appearance Settings */}
            {activeTab === 'appearance' && (
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">Appearance</h2>
                <div className="space-y-6">
                  {/* Theme Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Theme</label>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { id: 'light', name: 'Light', icon: Sun, color: 'bg-white' },
                        { id: 'dark', name: 'Dark', icon: Moon, color: 'bg-gray-800' },
                        { id: 'system', name: 'System', icon: Monitor, color: 'bg-gradient-to-r from-white to-gray-800' }
                      ].map((themeOption) => (
                        <button
                          key={themeOption.id}
                          onClick={() => {
                            setAppearance({ ...appearance, theme: themeOption.id });
                            if (themeOption.id === 'dark') {
                              document.documentElement.classList.add('dark');
                              localStorage.setItem('theme', 'dark');
                            } else if (themeOption.id === 'light') {
                              document.documentElement.classList.remove('dark');
                              localStorage.setItem('theme', 'light');
                            } else {
                              if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                                document.documentElement.classList.add('dark');
                              } else {
                                document.documentElement.classList.remove('dark');
                              }
                              localStorage.setItem('theme', 'system');
                            }
                            toast.success(`${themeOption.name} theme applied`);
                          }}
                          className={`p-4 border-2 rounded-lg capitalize transition-all ${
                            appearance.theme === themeOption.id 
                              ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/50' 
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                          }`}
                        >
                          <div className="flex flex-col items-center gap-2">
                            <themeOption.icon size={24} className={appearance.theme === themeOption.id ? 'text-blue-600' : 'text-gray-600 dark:text-gray-400'} />
                            <span className="font-medium dark:text-white">{themeOption.name}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Font Size Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Font Size</label>
                    <div className="flex gap-4">
                      {[
                        { size: 'small', value: '14px', label: 'Small' },
                        { size: 'medium', value: '16px', label: 'Medium' },
                        { size: 'large', value: '18px', label: 'Large' }
                      ].map((font) => (
                        <button
                          key={font.size}
                          onClick={() => {
                            setAppearance({ ...appearance, fontSize: font.size });
                            document.documentElement.style.fontSize = font.value;
                            localStorage.setItem('fontSize', font.size);
                            toast.success(`Font size changed to ${font.label}`);
                          }}
                          className={`flex-1 py-3 px-4 rounded-lg capitalize transition-all flex items-center justify-center gap-2 ${
                            appearance.fontSize === font.size 
                              ? 'bg-blue-600 text-white shadow-md' 
                              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                          }`}
                        >
                          <Type size={16} />
                          {font.label}
                        </button>
                      ))}
                    </div>
                    <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <p className="text-gray-600 dark:text-gray-400 mb-2">Preview text:</p>
                      <p className="text-gray-800 dark:text-white" style={{ fontSize: appearance.fontSize === 'small' ? '14px' : appearance.fontSize === 'medium' ? '16px' : '18px' }}>
                        This is how text will look with the selected font size. The quick brown fox jumps over the lazy dog.
                      </p>
                    </div>
                  </div>

                  {/* Animations Toggle */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div>
                      <p className="font-medium dark:text-white">Animations</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Enable smooth animations throughout the app</p>
                    </div>
                    <button
                      onClick={() => {
                        setAppearance({ ...appearance, animations: !appearance.animations });
                        if (!appearance.animations) {
                          document.body.classList.add('disable-animations');
                          localStorage.setItem('animations', 'false');
                        } else {
                          document.body.classList.remove('disable-animations');
                          localStorage.setItem('animations', 'true');
                        }
                        toast.success(appearance.animations ? 'Animations disabled' : 'Animations enabled');
                      }}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        appearance.animations ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          appearance.animations ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Compact Mode Toggle */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div>
                      <p className="font-medium dark:text-white">Compact Mode</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Reduce spacing and padding for denser layout</p>
                    </div>
                    <button
                      onClick={() => {
                        setAppearance({ ...appearance, compactMode: !appearance.compactMode });
                        if (!appearance.compactMode) {
                          document.body.classList.add('compact-mode');
                          localStorage.setItem('compactMode', 'true');
                        } else {
                          document.body.classList.remove('compact-mode');
                          localStorage.setItem('compactMode', 'false');
                        }
                        toast.success(appearance.compactMode ? 'Compact mode disabled' : 'Compact mode enabled');
                      }}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        appearance.compactMode ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          appearance.compactMode ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Reset Appearance Button */}
                  <div className="pt-4">
                    <button
                      onClick={() => {
                        setAppearance({
                          theme: 'light',
                          sidebarCollapsed: false,
                          fontSize: 'medium',
                          animations: true,
                          compactMode: false
                        });
                        document.documentElement.classList.remove('dark');
                        document.documentElement.style.fontSize = '16px';
                        document.body.classList.remove('compact-mode', 'disable-animations');
                        localStorage.removeItem('theme');
                        localStorage.removeItem('fontSize');
                        localStorage.removeItem('compactMode');
                        localStorage.removeItem('animations');
                        toast.success('Appearance settings reset to default');
                      }}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      Reset to Default Appearance
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* System Settings */}
            {activeTab === 'system' && (
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">System Settings</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Company Name</label>
                    <input
                      type="text"
                      value={system.companyName}
                      onChange={(e) => setSystem({ ...system, companyName: e.target.value })}
                      className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Timezone</label>
                      <select
                        value={system.timezone}
                        onChange={(e) => setSystem({ ...system, timezone: e.target.value })}
                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      >
                        <option>America/New_York</option>
                        <option>America/Los_Angeles</option>
                        <option>Europe/London</option>
                        <option>Asia/Tokyo</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date Format</label>
                      <select
                        value={system.dateFormat}
                        onChange={(e) => setSystem({ ...system, dateFormat: e.target.value })}
                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      >
                        <option>MM/DD/YYYY</option>
                        <option>DD/MM/YYYY</option>
                        <option>YYYY-MM-DD</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Currency</label>
                      <select
                        value={system.currency}
                        onChange={(e) => setSystem({ ...system, currency: e.target.value })}
                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      >
                        <option>USD</option>
                        <option>EUR</option>
                        <option>GBP</option>
                        <option>JPY</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Language</label>
                      <select
                        value={system.language}
                        onChange={(e) => setSystem({ ...system, language: e.target.value })}
                        className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      >
                        <option>English</option>
                        <option>Spanish</option>
                        <option>French</option>
                        <option>German</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button
                      onClick={() => toast.success('System settings saved!')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
                    >
                      Save System Settings
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Backup Settings */}
            {activeTab === 'backup' && (
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white">Backup & Data Management</h2>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div>
                      <p className="font-medium dark:text-white">Automatic Backup</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Regularly backup your data automatically</p>
                    </div>
                    <button
                      onClick={() => setBackup({ ...backup, autoBackup: !backup.autoBackup })}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        backup.autoBackup ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${backup.autoBackup ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  </div>

                  {backup.autoBackup && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Backup Frequency</label>
                        <select
                          value={backup.backupFrequency}
                          onChange={(e) => setBackup({ ...backup, backupFrequency: e.target.value })}
                          className="px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        >
                          <option>daily</option>
                          <option>weekly</option>
                          <option>monthly</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Backup Time</label>
                        <input
                          type="time"
                          value={backup.backupTime}
                          onChange={(e) => setBackup({ ...backup, backupTime: e.target.value })}
                          className="px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Retention Period (days)</label>
                        <select
                          value={backup.retentionDays}
                          onChange={(e) => setBackup({ ...backup, retentionDays: e.target.value })}
                          className="px-3 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        >
                          <option>7</option>
                          <option>30</option>
                          <option>60</option>
                          <option>90</option>
                        </select>
                      </div>
                    </>
                  )}

                  <div className="border-t dark:border-gray-700 pt-6">
                    <h3 className="text-lg font-medium mb-4 text-gray-800 dark:text-white">Manual Actions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <button
                        onClick={handleExportData}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                      >
                        <Download size={18} />
                        Export Data
                      </button>
                      <button
                        onClick={() => toast.success('Backup created successfully!')}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        <RefreshCw size={18} />
                        Create Backup Now
                      </button>
                      <button
                        onClick={handleClearCache}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
                      >
                        <Trash2 size={18} />
                        Clear Cache
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Reset all settings to default?')) {
                            toast.success('Settings reset to default');
                          }
                        }}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                      >
                        <AlertCircle size={18} />
                        Reset to Default
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;