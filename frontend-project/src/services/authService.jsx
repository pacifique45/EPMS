import api from './api';
import { saveToken, saveUser, removeToken } from '../utils/helpers';

class AuthService {
  async login(credentials) {
    try {
      console.log('AuthService: Login to:', '/auth/login');
      const response = await api.post('/auth/login', credentials);
      console.log('AuthService: Login response:', response.data);
      
      if (response.data.token) {
        saveToken(response.data.token);
        saveUser(response.data.user);
      }
      return response.data;
    } catch (error) {
      console.error('AuthService: Login error', error.response?.data || error.message);
      throw error.response?.data || { error: 'Login failed' };
    }
  }

  async register(userData) {
    try {
      console.log('AuthService: Register to:', '/auth/register');
      console.log('AuthService: Registration data:', userData);
      
      const response = await api.post('/auth/register', userData);
      console.log('AuthService: Registration response:', response.data);
      
      if (response.data.token) {
        saveToken(response.data.token);
        saveUser(response.data.user);
      }
      return response.data;
    } catch (error) {
      console.error('AuthService: Registration error', error.response?.data || error.message);
      throw error.response?.data || { error: 'Registration failed' };
    }
  }

  logout() {
    removeToken();
  }

  getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  isAuthenticated() {
    return !!localStorage.getItem('token');
  }
}

export default new AuthService();