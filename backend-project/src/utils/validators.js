const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePhone = (phone) => {
  const phoneRegex = /^[0-9+\-\s()]{10,15}$/;
  return phoneRegex.test(phone);
};

const validatePasswordStrength = (password) => {
  const minLength = 6;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  const strength = {
    score: 0,
    isValid: password.length >= minLength,
    message: []
  };
  
  if (password.length < minLength) {
    strength.message.push(`Password must be at least ${minLength} characters`);
  }
  if (hasUpperCase) strength.score++;
  if (hasLowerCase) strength.score++;
  if (hasNumbers) strength.score++;
  if (hasSpecialChar) strength.score++;
  
  if (strength.score >= 3) {
    strength.message.push('Password strength: Strong');
  } else if (strength.score >= 2) {
    strength.message.push('Password strength: Medium');
  } else {
    strength.message.push('Password strength: Weak');
  }
  
  return strength;
};

const validateDateRange = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  if (start > end) {
    return { isValid: false, message: 'Start date cannot be after end date' };
  }
  
  return { isValid: true };
};

const validateSalaryRange = (grossSalary, deductions) => {
  const errors = {};
  
  if (grossSalary < 0) {
    errors.grossSalary = 'Gross salary cannot be negative';
  }
  
  if (deductions < 0) {
    errors.deductions = 'Deductions cannot be negative';
  }
  
  if (deductions > grossSalary) {
    errors.deductions = 'Deductions cannot exceed gross salary';
  }
  
  return errors;
};

module.exports = {
  validateEmail,
  validatePhone,
  validatePasswordStrength,
  validateDateRange,
  validateSalaryRange
};