module.exports = {
  GENDER_OPTIONS: ['Male', 'Female', 'Other'],
  
  MONTHS: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ],
  
  USER_ROLES: {
    ADMIN: 'admin',
    USER: 'user'
  },
  
  SALARY_VALIDATION: {
    MIN_GROSS_SALARY: 0,
    MAX_GROSS_SALARY: 10000000,
    MIN_DEDUCTION: 0,
    MAX_DEDUCTION_PERCENTAGE: 0.5 // 50% of gross salary
  },
  
  EMPLOYEE_VALIDATION: {
    MIN_NAME_LENGTH: 2,
    MAX_NAME_LENGTH: 50,
    PHONE_REGEX: /^[0-9+\-\s()]{10,15}$/
  },
  
  PAGINATION: {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 10,
    MAX_LIMIT: 100
  }
};