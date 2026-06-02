class DepartmentModel {
  constructor(data = {}) {
    this.DepartmentCode = data.DepartmentCode || '';
    this.DepartmentName = data.DepartmentName || '';
    this.GrossSalary = parseFloat(data.GrossSalary) || 0;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  validate() {
    const errors = {};
    
    if (!this.DepartmentCode) {
      errors.DepartmentCode = 'Department code is required';
    }
    if (this.DepartmentCode && this.DepartmentCode.length > 10) {
      errors.DepartmentCode = 'Department code must be at most 10 characters';
    }
    if (!this.DepartmentName) {
      errors.DepartmentName = 'Department name is required';
    }
    if (!this.GrossSalary || this.GrossSalary <= 0) {
      errors.GrossSalary = 'Gross salary must be greater than 0';
    }
    
    return errors;
  }

  toJSON() {
    return {
      DepartmentCode: this.DepartmentCode,
      DepartmentName: this.DepartmentName,
      GrossSalary: this.GrossSalary
    };
  }
}

module.exports = DepartmentModel;