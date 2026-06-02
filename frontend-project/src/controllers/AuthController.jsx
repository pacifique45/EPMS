// Mock AuthController for development
// Replace with actual API calls when backend is ready

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class AuthController {
  // Register new user
  static async register(userData) {
    try {
      // Simulate API call
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          // Validate email format
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(userData.email)) {
            reject({ error: 'Invalid email format' });
            return;
          }

          // Validate username
          if (userData.username.length < 3) {
            reject({ error: 'Username must be at least 3 characters' });
            return;
          }

          // Check if user already exists (mock check)
          const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
          const userExists = existingUsers.some(
            u => u.username === userData.username || u.email === userData.email
          );

          if (userExists) {
            reject({ error: 'Username or email already exists' });
            return;
          }

          // Create new user
          const newUser = {
            id: Date.now(),
            ...userData,
            createdAt: new Date().toISOString()
          };

          // Save to localStorage (mock database)
          existingUsers.push(newUser);
          localStorage.setItem('users', JSON.stringify(existingUsers));

          // Create token (mock JWT)
          const token = btoa(JSON.stringify({ id: newUser.id, username: newUser.username }));

          // Save current user
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify({
            id: newUser.id,
            username: newUser.username,
            email: newUser.email,
            fullName: newUser.fullName
          }));

          resolve({ success: true, token, user: newUser });
        }, 1000);
      });
    } catch (error) {
      throw error;
    }
  }

  // Login user
  static async login(credentials) {
    try {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const users = JSON.parse(localStorage.getItem('users') || '[]');
          
          // Check for demo admin account
          if (credentials.username === 'admin' && credentials.password === 'admin123') {
            const adminUser = {
              id: 1,
              username: 'admin',
              email: 'admin@smartpark.com',
              fullName: 'Admin User',
              role: 'Super Admin'
            };
            const token = btoa(JSON.stringify({ id: 1, username: 'admin' }));
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(adminUser));
            resolve({ success: true, token, user: adminUser });
            return;
          }

          // Check for registered users
          const user = users.find(
            u => (u.username === credentials.username || u.email === credentials.username) &&
                 u.password === credentials.password
          );

          if (user) {
            const token = btoa(JSON.stringify({ id: user.id, username: user.username }));
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify({
              id: user.id,
              username: user.username,
              email: user.email,
              fullName: user.fullName
            }));
            resolve({ success: true, token, user });
          } else {
            reject({ error: 'Invalid username or password' });
          }
        }, 1000);
      });
    } catch (error) {
      throw error;
    }
  }

  // Logout user
  static async logout() {
    try {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return Promise.resolve({ success: true });
    } catch (error) {
      throw error;
    }
  }

  // Get current user
  static async getCurrentUser() {
    try {
      const user = localStorage.getItem('user');
      const token = localStorage.getItem('token');
      
      if (token && user) {
        return Promise.resolve(JSON.parse(user));
      }
      return Promise.resolve(null);
    } catch (error) {
      throw error;
    }
  }

  // Check if user is authenticated
  static isAuthenticated() {
    return !!localStorage.getItem('token');
  }

  // Update user profile
  static async updateProfile(userData) {
    try {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
          const users = JSON.parse(localStorage.getItem('users') || '[]');
          
          const updatedUser = { ...currentUser, ...userData };
          const updatedUsers = users.map(u => 
            u.id === currentUser.id ? { ...u, ...userData } : u
          );
          
          localStorage.setItem('users', JSON.stringify(updatedUsers));
          localStorage.setItem('user', JSON.stringify(updatedUser));
          
          resolve({ success: true, user: updatedUser });
        }, 500);
      });
    } catch (error) {
      throw error;
    }
  }

  // Change password
  static async changePassword(oldPassword, newPassword) {
    try {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
          const users = JSON.parse(localStorage.getItem('users') || '[]');
          
          const user = users.find(u => u.id === currentUser.id);
          
          if (user && user.password === oldPassword) {
            user.password = newPassword;
            localStorage.setItem('users', JSON.stringify(users));
            resolve({ success: true });
          } else {
            reject({ error: 'Current password is incorrect' });
          }
        }, 500);
      });
    } catch (error) {
      throw error;
    }
  }
}

export default AuthController;