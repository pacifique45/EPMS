import api from '../services/api';

class SalaryController {
  async fetchSalaries() {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }
      
      const response = await api.get('/salaries');
      console.log('Salaries response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Fetch salaries error:', error);
      throw error;
    }
  }

  async fetchEmployees() {
    try {
      const response = await api.get('/employees/list');
      return response.data;
    } catch (error) {
      console.error('Fetch employees for salary error:', error);
      throw error;
    }
  }

  async createSalary(salaryData) {
    try {
      const response = await api.post('/salaries', salaryData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async updateSalary(id, salaryData) {
    try {
      const response = await api.put(`/salaries/${id}`, salaryData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async deleteSalary(id) {
    try {
      const response = await api.delete(`/salaries/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}

export default new SalaryController();