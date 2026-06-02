import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DollarSign, TrendingUp, Calendar, CheckCircle, Clock, ArrowLeft, Plus, Eye, XCircle } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

function SalariesPage() {
  const navigate = useNavigate();
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(new Date().toLocaleString('default', { month: 'long' }));
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [formData, setFormData] = useState({
    employeeId: '',
    employeeName: '',
    department: '',
    amount: '',
    month: '',
    year: '',
    status: 'Pending',
    paymentDate: ''
  });

  const API_URL = 'http://localhost:5000/api';

  // Get auth token
  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    };
  };

  useEffect(() => {
    fetchSalaries();
    fetchEmployees();
  }, []);

  const fetchSalaries = async () => {
    try {
      const response = await axios.get(`${API_URL}/salaries`, getAuthHeaders());
      setSalaries(response.data);
    } catch (error) {
      console.error('Error fetching salaries:', error);
      toast.error('Failed to fetch salaries');
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await axios.get(`${API_URL}/employees`, getAuthHeaders());
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
      toast.error('Failed to fetch employees');
    }
  };

  const handleEmployeeChange = (e) => {
    const employeeId = e.target.value;
    const employee = employees.find(emp => emp.id === parseInt(employeeId));
    if (employee) {
      // Calculate monthly salary (annual salary / 12)
      const monthlyAmount = (employee.salary / 12).toFixed(2);
      setFormData({
        ...formData,
        employeeId: employee.id,
        employeeName: employee.name,
        department: employee.department,
        amount: monthlyAmount,
        month: selectedMonth,
        year: selectedYear
      });
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.employeeId || !formData.amount || !selectedMonth || !selectedYear) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    const salaryData = {
      employeeId: parseInt(formData.employeeId),
      employeeName: formData.employeeName,
      department: formData.department,
      amount: parseFloat(formData.amount),
      month: selectedMonth,
      year: parseInt(selectedYear),
      status: 'Pending',
      paymentDate: null
    };
    
    console.log('Sending salary data:', salaryData);
    
    try {
      const response = await axios.post(`${API_URL}/salaries`, salaryData, getAuthHeaders());
      console.log('Response:', response.data);
      toast.success('Salary record added successfully!');
      fetchSalaries();
      setShowModal(false);
      setFormData({
        employeeId: '',
        employeeName: '',
        department: '',
        amount: '',
        month: '',
        year: '',
        status: 'Pending',
        paymentDate: ''
      });
    } catch (error) {
      console.error('Error details:', error.response?.data);
      toast.error(error.response?.data?.error || 'Failed to create salary record');
    }
  };

  const handleProcessPayment = async (id) => {
    try {
      await axios.put(`${API_URL}/salaries/${id}`, 
        { status: 'Paid', paymentDate: new Date().toISOString().split('T')[0] },
        getAuthHeaders()
      );
      toast.success('Salary processed successfully!');
      fetchSalaries();
    } catch (error) {
      console.error('Error processing payment:', error);
      toast.error('Failed to process salary');
    }
  };

  const totalSalaries = salaries.reduce((sum, s) => sum + (parseFloat(s.amount) || 0), 0);
  const paidSalaries = salaries.filter(s => s.status === 'Paid').reduce((sum, s) => sum + (parseFloat(s.amount) || 0), 0);
  const pendingSalaries = salaries.filter(s => s.status === 'Pending').reduce((sum, s) => sum + (parseFloat(s.amount) || 0), 0);
  
  const filteredSalaries = salaries.filter(s => s.month === selectedMonth && s.year === selectedYear);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/dashboard')} 
            className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
          >
            <ArrowLeft size={20} />
            Back to Dashboard
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Salary Management</h1>
            <p className="text-gray-600">Process and manage employee salaries</p>
          </div>
        </div>
        <button 
          onClick={() => setShowModal(true)} 
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={20} /> Add Salary
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <DollarSign className="text-green-600" size={24} />
            </div>
            <span className="text-xs text-gray-500">Total</span>
          </div>
          <p className="text-sm text-gray-600">Total Salary Budget</p>
          <p className="text-2xl font-bold text-gray-800">${totalSalaries.toLocaleString()}</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <CheckCircle className="text-blue-600" size={24} />
            </div>
          </div>
          <p className="text-sm text-gray-600">Paid Amount</p>
          <p className="text-2xl font-bold text-green-600">${paidSalaries.toLocaleString()}</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Clock className="text-yellow-600" size={24} />
            </div>
          </div>
          <p className="text-sm text-gray-600">Pending Amount</p>
          <p className="text-2xl font-bold text-yellow-600">${pendingSalaries.toLocaleString()}</p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <TrendingUp className="text-purple-600" size={24} />
            </div>
          </div>
          <p className="text-sm text-gray-600">Total Employees</p>
          <p className="text-2xl font-bold text-purple-600">{employees.length}</p>
        </div>
      </div>

      {/* Filter and Salary Records */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-lg font-semibold">Salary Records - {selectedMonth} {selectedYear}</h2>
          <div className="flex gap-2">
            <select 
              value={selectedMonth} 
              onChange={(e) => setSelectedMonth(e.target.value)} 
              className="px-3 py-1 border rounded-lg"
            >
              {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(m => (
                <option key={m}>{m}</option>
              ))}
            </select>
            <select 
              value={selectedYear} 
              onChange={(e) => setSelectedYear(Number(e.target.value))} 
              className="px-3 py-1 border rounded-lg"
            >
              {[2022, 2023, 2024, 2025].map(y => <option key={y}>{y}</option>)}
            </select>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Month/Year</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Payment Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredSalaries.map((salary) => (
                <tr key={salary.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{salary.employeeName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{salary.department}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">${parseFloat(salary.amount).toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{salary.month} {salary.year}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      salary.status === 'Paid' ? 'bg-green-100 text-green-800' : 
                      salary.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
                      'bg-red-100 text-red-800'
                    }`}>
                      {salary.status}
                    </span>
                   </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{salary.paymentDate || '-'}</td>
                  <td className="px-6 py-4">
                    {salary.status === 'Pending' && (
                      <button 
                        onClick={() => handleProcessPayment(salary.id)} 
                        className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700"
                      >
                        Process Payment
                      </button>
                    )}
                    {salary.status === 'Paid' && (
                      <span className="text-green-600 text-sm">✓ Completed</span>
                    )}
                  </td>
                 </tr>
              ))}
              {filteredSalaries.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-8 text-gray-500">
                    No salary records found for {selectedMonth} {selectedYear}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Salary Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-md p-6">
            <h2 className="text-xl font-bold mb-4">Add Salary Record</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Select Employee *</label>
                  <select 
                    name="employeeId" 
                    onChange={handleEmployeeChange} 
                    className="w-full px-3 py-2 border rounded-lg" 
                    required
                    value={formData.employeeId}
                  >
                    <option value="">Select Employee</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name} - {emp.department} (${emp.salary.toLocaleString()}/year)
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Department</label>
                  <input 
                    type="text" 
                    value={formData.department} 
                    className="w-full px-3 py-2 border rounded-lg bg-gray-100" 
                    readOnly 
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Monthly Amount ($) *</label>
                  <input 
                    type="number" 
                    name="amount" 
                    value={formData.amount} 
                    onChange={handleChange} 
                    className="w-full px-3 py-2 border rounded-lg" 
                    step="0.01" 
                    required 
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Month</label>
                  <input 
                    type="text" 
                    value={selectedMonth} 
                    className="w-full px-3 py-2 border rounded-lg bg-gray-100" 
                    readOnly 
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Year</label>
                  <input 
                    type="text" 
                    value={selectedYear} 
                    className="w-full px-3 py-2 border rounded-lg bg-gray-100" 
                    readOnly 
                  />
                </div>
              </div>
              
              <div className="flex justify-end gap-3 mt-6">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)} 
                  className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Add Salary
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default SalariesPage;