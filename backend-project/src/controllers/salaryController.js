const { getConnection } = require('../config/database');

const salaryController = {
  async getAllSalaries(req, res) {
    try {
      const connection = await getConnection();
      const [salaries] = await connection.execute(`
        SELECT s.*, e.FirstName, e.LastName 
        FROM Salary s 
        LEFT JOIN Employee e ON s.employeeNumber = e.employeeNumber
        ORDER BY s.id DESC
      `);
      res.json(salaries);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async createSalary(req, res) {
    try {
      const { employeeNumber, GrossSalary, TotalDeduction, NetSalary, month } = req.body;
      const connection = await getConnection();
      const [result] = await connection.execute(
        'INSERT INTO Salary (employeeNumber, GrossSalary, TotalDeduction, NetSalary, month) VALUES (?, ?, ?, ?, ?)',
        [employeeNumber, GrossSalary, TotalDeduction, NetSalary, month]
      );
      res.status(201).json({ message: 'Salary created successfully', id: result.insertId });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async updateSalary(req, res) {
    try {
      const { id } = req.params;
      const { GrossSalary, TotalDeduction, NetSalary, month } = req.body;
      const connection = await getConnection();
      await connection.execute(
        'UPDATE Salary SET GrossSalary=?, TotalDeduction=?, NetSalary=?, month=? WHERE id=?',
        [GrossSalary, TotalDeduction, NetSalary, month, id]
      );
      res.json({ message: 'Salary updated successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  async deleteSalary(req, res) {
    try {
      const { id } = req.params;
      const connection = await getConnection();
      await connection.execute('DELETE FROM Salary WHERE id=?', [id]);
      res.json({ message: 'Salary deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = salaryController;