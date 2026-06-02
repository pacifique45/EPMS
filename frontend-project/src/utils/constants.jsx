export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    VERIFY: '/auth/verify',
  },
  EMPLOYEES: {
    GET_ALL: '/employees',
    GET_ONE: '/employees/:id',
    CREATE: '/employees',
    UPDATE: '/employees/:id',
    DELETE: '/employees/:id',
    LIST: '/employees/list',
  },
  DEPARTMENTS: {
    GET_ALL: '/departments',
    CREATE: '/departments',
    LIST: '/departments/list',
  },
  SALARIES: {
    GET_ALL: '/salaries',
    CREATE: '/salaries',
    UPDATE: '/salaries/:id',
    DELETE: '/salaries/:id',
  },
};

export const GENDER_OPTIONS = ['Male', 'Female', 'Other'];
export const MONTH_OPTIONS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];