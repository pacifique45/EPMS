import api from '../services/api';

class DepartmentController {
  async fetchDepartments() {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }
      
      const response = await api.get('/departments');
      console.log('Departments response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Fetch departments error:', error);
      throw error;
    }
  }

  async createDepartment(departmentData) {
    try {
      const response = await api.post('/departments', departmentData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}

export default new DepartmentController();