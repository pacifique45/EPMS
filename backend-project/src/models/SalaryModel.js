class SalaryModel {
  constructor(data = {}) {
    this.id = data.id || null;
    this.employeeNumber = data.employeeNumber || '';
    this.GrossSalary = parseFloat(data.GrossSalary) || 0;
    this.TotalDeduction = parseFloat(data.TotalDeduction) || 0;
    this.NetSalary = parseFloat(data.NetSalary) || 0;
    this.month = data.month || '';
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  calculateNetSalary() {
    this.NetSalary = this.GrossSalary - this.TotalDeduction;
    return this.NetSalary;
  }

  validate() {
    const errors = {};
    
    if (!this.employeeNumber) {
      errors.employeeNumber = 'Employee number is required';
    }
    if (!this.GrossSalary || this.GrossSalary <= 0) {
      errors.GrossSalary = 'Gross salary must be greater than 0';
    }
    if (this.TotalDeduction < 0) {
      errors.TotalDeduction = 'Total deduction cannot be negative';
    }
    if (this.TotalDeduction > this.GrossSalary) {
      errors.TotalDeduction = 'Total deduction cannot exceed gross salary';
    }
    if (!this.month) {
      errors.month = 'Month is required';
    }
    
    return errors;
  }

  toJSON() {
    return {
      id: this.id,
      employeeNumber: this.employeeNumber,
      GrossSalary: this.GrossSalary,
      TotalDeduction: this.TotalDeduction,
      NetSalary: this.NetSalary,
      month: this.month
    };
  }
}

module.exports = SalaryModel;