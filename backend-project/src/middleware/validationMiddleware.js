// Simple validation without express-validator to avoid conflicts
const validateEmployee = (req, res, next) => {
  const { employeeNumber, FirstName, LastName, Position, DepartmentCode } = req.body;
  const errors = [];
  
  if (!employeeNumber) errors.push('Employee number is required');
  if (!FirstName) errors.push('First name is required');
  if (!LastName) errors.push('Last name is required');
  if (!Position) errors.push('Position is required');
  if (!DepartmentCode) errors.push('Department is required');
  
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  next();
};

const validateDepartment = (req, res, next) => {
  const { DepartmentCode, DepartmentName, GrossSalary } = req.body;
  const errors = [];
  
  if (!DepartmentCode) errors.push('Department code is required');
  if (!DepartmentName) errors.push('Department name is required');
  if (!GrossSalary || GrossSalary <= 0) errors.push('Gross salary must be greater than 0');
  
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  next();
};

const validateSalary = (req, res, next) => {
  const { employeeNumber, GrossSalary, TotalDeduction, month } = req.body;
  const errors = [];
  
  if (!employeeNumber) errors.push('Employee is required');
  if (!GrossSalary || GrossSalary <= 0) errors.push('Gross salary must be greater than 0');
  if (TotalDeduction < 0) errors.push('Total deduction cannot be negative');
  if (TotalDeduction > GrossSalary) errors.push('Total deduction cannot exceed gross salary');
  if (!month) errors.push('Month is required');
  
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  next();
};

const validateRegister = (req, res, next) => {
  const { username, email, password } = req.body;
  const errors = [];
  
  if (!username || username.length < 3) errors.push('Username must be at least 3 characters');
  if (!email || !email.includes('@')) errors.push('Please provide a valid email');
  if (!password || password.length < 6) errors.push('Password must be at least 6 characters');
  
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  next();
};

const validateLogin = (req, res, next) => {
  const { username, password } = req.body;
  const errors = [];
  
  if (!username) errors.push('Username/email is required');
  if (!password) errors.push('Password is required');
  
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  next();
};

module.exports = {
  validateEmployee,
  validateDepartment,
  validateSalary,
  validateRegister,
  validateLogin
};