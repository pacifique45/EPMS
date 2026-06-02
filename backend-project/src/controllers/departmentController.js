const { getConnection } = require('../config/database');

const departmentController = {
  async getAllDepartments(req, res) {
    try {
      const connection = await getConnection();
      const [departments] = await connection.execute('SELECT * FROM Department');
      res.json(departments);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async getDepartmentList(req, res) {
    try {
      const connection = await getConnection();
      const [departments] = await connection.execute('SELECT DepartmentCode, DepartmentName, GrossSalary FROM Department');
      res.json(departments);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async createDepartment(req, res) {
    try {
      const { DepartmentCode, DepartmentName, GrossSalary } = req.body;
      const connection = await getConnection();
      await connection.execute(
        'INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary) VALUES (?, ?, ?)',
        [DepartmentCode, DepartmentName, GrossSalary]
      );
      res.status(201).json({ message: 'Department created successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = departmentController;