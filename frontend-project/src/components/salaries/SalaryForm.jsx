import React, { useState, useEffect } from 'react';
import { MONTH_OPTIONS } from '../../../utils/constants';
import { calculateNetSalary } from '../../../utils/helpers';

function SalaryForm({ onSubmit, onCancel, initialData = {}, employees = [] }) {
  const [formData, setFormData] = useState({
    employeeNumber: initialData.employeeNumber || '',
    GrossSalary: initialData.GrossSalary || '',
    TotalDeduction: initialData.TotalDeduction || '',
    month: initialData.month || ''
  });
  const [netSalary, setNetSalary] = useState(0);

  useEffect(() => {
    const gross = parseFloat(formData.GrossSalary) || 0;
    const deduction = parseFloat(formData.TotalDeduction) || 0;
    setNetSalary(calculateNetSalary(gross, deduction));
  }, [formData.GrossSalary, formData.TotalDeduction]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      NetSalary: netSalary
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="input-label">Employee *</label>
          <select
            name="employeeNumber"
            value={formData.employeeNumber}
            onChange={handleChange}
            className="input-field"
            required
          >
            <option value="">Select Employee</option>
            {employees.map(emp => (
              <option key={emp.employeeNumber} value={emp.employeeNumber}>
                {emp.FirstName} {emp.LastName} ({emp.employeeNumber})
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="input-label">Gross Salary (RWF) *</label>
          <input
            type="number"
            name="GrossSalary"
            value={formData.GrossSalary}
            onChange={handleChange}
            className="input-field"
            placeholder="Enter gross salary"
            required
          />
        </div>
        
        <div>
          <label className="input-label">Total Deduction (RWF) *</label>
          <input
            type="number"
            name="TotalDeduction"
            value={formData.TotalDeduction}
            onChange={handleChange}
            className="input-field"
            placeholder="Enter deductions"
            required
          />
        </div>
        
        <div>
          <label className="input-label">Net Salary (RWF)</label>
          <input
            type="text"
            value={netSalary.toFixed(2)}
            className="input-field bg-gray-100"
            readOnly
          />
        </div>
        
        <div>
          <label className="input-label">Month *</label>
          <select
            name="month"
            value={formData.month}
            onChange={handleChange}
            className="input-field"
            required
          >
            <option value="">Select Month</option>
            {MONTH_OPTIONS.map(month => (
              <option key={month} value={month}>{month}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="flex space-x-3 pt-4">
        <button type="submit" className="btn-primary">Save Salary</button>
        <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
      </div>
    </form>
  );
}

export default SalaryForm;