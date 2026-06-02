import api from '../services/api';

class EmployeeController {
  async fetchEmployees() {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }
      
      const response = await api.get('/employees');
      return response.data;
    } catch (error) {
      console.error('Fetch employees error:', error);
      throw error;
    }
  }

  async fetchDepartments() {
    try {
      const response = await api.get('/departments/list');
      return response.data;
    } catch (error) {
      console.error('Fetch departments error:', error);
      throw error;
    }
  }

  async createEmployee(employeeData) {
    try {
      const response = await api.post('/employees', employeeData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}

export default new EmployeeController();