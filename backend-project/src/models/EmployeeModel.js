class EmployeeModel {
  constructor(data = {}) {
    this.employeeNumber = data.employeeNumber || null;
    this.FirstName = data.FirstName || '';
    this.LastName = data.LastName || '';
    this.Position = data.Position || '';
    this.Address = data.Address || '';
    this.Telephone = data.Telephone || '';
    this.Gender = data.Gender || '';
    this.hiredDate = data.hiredDate || null;
    this.DepartmentCode = data.DepartmentCode || null;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  getFullName() {
    return `${this.FirstName} ${this.LastName}`;
  }

  validate() {
    const errors = {};
    
    if (!this.employeeNumber) {
      errors.employeeNumber = 'Employee number is required';
    }
    if (!this.FirstName) {
      errors.FirstName = 'First name is required';
    }
    if (!this.LastName) {
      errors.LastName = 'Last name is required';
    }
    if (!this.Position) {
      errors.Position = 'Position is required';
    }
    if (this.Telephone && !this.validatePhone(this.Telephone)) {
      errors.Telephone = 'Invalid phone number format';
    }
    
    return errors;
  }

  validatePhone(phone) {
    const phoneRegex = /^[0-9+\-\s()]{10,15}$/;
    return phoneRegex.test(phone);
  }

  toJSON() {
    return {
      employeeNumber: this.employeeNumber,
      FirstName: this.FirstName,
      LastName: this.LastName,
      Position: this.Position,
      Address: this.Address,
      Telephone: this.Telephone,
      Gender: this.Gender,
      hiredDate: this.hiredDate,
      DepartmentCode: this.DepartmentCode,
      fullName: this.getFullName()
    };
  }
}

module.exports = EmployeeModel;