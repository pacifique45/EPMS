import api from './api';
import { API_ENDPOINTS } from '../utils/constants';

class SalaryService {
  async getAllSalaries() {
    try {
      const response = await api.get(API_ENDPOINTS.SALARIES.GET_ALL);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to fetch salaries' };
    }
  }

  async createSalary(salaryData) {
    try {
      const response = await api.post(API_ENDPOINTS.SALARIES.CREATE, salaryData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to create salary record' };
    }
  }

  async updateSalary(id, salaryData) {
    try {
      const response = await api.put(API_ENDPOINTS.SALARIES.UPDATE.replace(':id', id), salaryData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to update salary record' };
    }
  }

  async deleteSalary(id) {
    try {
      const response = await api.delete(API_ENDPOINTS.SALARIES.DELETE.replace(':id', id));
      return response.data;
    } catch (error) {
      throw error.response?.data || { error: 'Failed to delete salary record' };
    }
  }
}

export default new SalaryService();