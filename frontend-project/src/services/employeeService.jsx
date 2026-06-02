import api from './api';
import { API_ENDPOINTS } from '../utils/constants';

class EmployeeService {
  async getAllEmployees() {
    try {
      const response = await api.get(API_ENDPOINTS.EMPLOYEES.GET_ALL);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch employees' };
    }
  }

  async getEmployeeList() {
    try {
      const response = await api.get(API_ENDPOINTS.EMPLOYEES.LIST);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch employee list' };
    }
  }

  async createEmployee(employeeData) {
    try {
      const response = await api.post(API_ENDPOINTS.EMPLOYEES.CREATE, employeeData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to create employee' };
    }
  }

  async updateEmployee(id, employeeData) {
    try {
      const response = await api.put(API_ENDPOINTS.EMPLOYEES.UPDATE.replace(':id', id), employeeData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to update employee' };
    }
  }

  async deleteEmployee(id) {
    try {
      const response = await api.delete(API_ENDPOINTS.EMPLOYEES.DELETE.replace(':id', id));
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to delete employee' };
    }
  }
}

export default new EmployeeService();