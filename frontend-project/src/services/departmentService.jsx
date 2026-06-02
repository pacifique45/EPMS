import api from './api';
import { API_ENDPOINTS } from '../utils/constants';

class DepartmentService {
  async getAllDepartments() {
    try {
      const response = await api.get(API_ENDPOINTS.DEPARTMENTS.GET_ALL);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch departments' };
    }
  }

  async getDepartmentList() {
    try {
      const response = await api.get(API_ENDPOINTS.DEPARTMENTS.LIST);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch department list' };
    }
  }

  async createDepartment(departmentData) {
    try {
      const response = await api.post(API_ENDPOINTS.DEPARTMENTS.CREATE, departmentData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to create department' };
    }
  }
}

export default new DepartmentService();