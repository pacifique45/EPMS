export const formatCurrency = (amount) => {
  if (!amount && amount !== 0) return '0 RWF';
  return `${Number(amount).toLocaleString()} RWF`;
};

export const formatDate = (date) => {
  if (!date) return 'N/A';
  return new Date(date).toLocaleDateString();
};

export const calculateNetSalary = (grossSalary, deductions) => {
  const gross = Number(grossSalary) || 0;
  const deduction = Number(deductions) || 0;
  return gross - deduction;
};

export const saveToken = (token) => {
  localStorage.setItem('token', token);
};

export const getToken = () => {
  return localStorage.getItem('token');
};

export const removeToken = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const saveUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};