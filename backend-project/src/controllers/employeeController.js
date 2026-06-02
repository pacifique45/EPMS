const { getConnection } = require('../config/database');

const employeeController = {
  async getAllEmployees(req, res) {
    try {
      const connection = await getConnection();
      const [employees] = await connection.execute(`
        SELECT e.*, d.DepartmentName 
        FROM Employee e 
        LEFT JOIN Department d ON e.DepartmentCode = d.DepartmentCode
      `);
      res.json(employees);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async getEmployeeList(req, res) {
    try {
      const connection = await getConnection();
      const [employees] = await connection.execute(
        'SELECT employeeNumber, FirstName, LastName FROM Employee'
      );
      res.json(employees);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async createEmployee(req, res) {
    try {
      const { employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode } = req.body;
      const connection = await getConnection();
      await connection.execute(
        'INSERT INTO Employee (employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode]
      );
      res.status(201).json({ message: 'Employee created successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = employeeController;