import React, { useState } from 'react';
import { GENDER_OPTIONS } from '../../../utils/constants';

function EmployeeForm({ onSubmit, onCancel, initialData = {}, departments = [] }) {
  const [formData, setFormData] = useState({
    employeeNumber: initialData.employeeNumber || '',
    FirstName: initialData.FirstName || '',
    LastName: initialData.LastName || '',
    Position: initialData.Position || '',
    Address: initialData.Address || '',
    Telephone: initialData.Telephone || '',
    Gender: initialData.Gender || '',
    hiredDate: initialData.hiredDate || '',
    DepartmentCode: initialData.DepartmentCode || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="input-label">Employee Number *</label>
          <input
            type="text"
            name="employeeNumber"
            value={formData.employeeNumber}
            onChange={handleChange}
            className="input-field"
            placeholder="e.g., EMP001"
            required
            disabled={!!initialData.employeeNumber}
          />
        </div>
        
        <div>
          <label className="input-label">First Name *</label>
          <input
            type="text"
            name="FirstName"
            value={formData.FirstName}
            onChange={handleChange}
            className="input-field"
            placeholder="Enter first name"
            required
          />
        </div>
        
        <div>
          <label className="input-label">Last Name *</label>
          <input
            type="text"
            name="LastName"
            value={formData.LastName}
            onChange={handleChange}
            className="input-field"
            placeholder="Enter last name"
            required
          />
        </div>
        
        <div>
          <label className="input-label">Position *</label>
          <input
            type="text"
            name="Position"
            value={formData.Position}
            onChange={handleChange}
            className="input-field"
            placeholder="e.g., Manager, Developer"
            required
          />
        </div>
        
        <div>
          <label className="input-label">Address</label>
          <input
            type="text"
            name="Address"
            value={formData.Address}
            onChange={handleChange}
            className="input-field"
            placeholder="Enter address"
          />
        </div>
        
        <div>
          <label className="input-label">Telephone</label>
          <input
            type="tel"
            name="Telephone"
            value={formData.Telephone}
            onChange={handleChange}
            className="input-field"
            placeholder="e.g., +250 78XXXXXXX"
          />
        </div>
        
        <div>
          <label className="input-label">Gender</label>
          <select
            name="Gender"
            value={formData.Gender}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">Select Gender</option>
            {GENDER_OPTIONS.map(gender => (
              <option key={gender} value={gender}>{gender}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="input-label">Hired Date</label>
          <input
            type="date"
            name="hiredDate"
            value={formData.hiredDate}
            onChange={handleChange}
            className="input-field"
          />
        </div>
        
        <div>
          <label className="input-label">Department *</label>
          <select
            name="DepartmentCode"
            value={formData.DepartmentCode}
            onChange={handleChange}
            className="input-field"
            required
          >
            <option value="">Select Department</option>
            {departments.map(dept => (
              <option key={dept.DepartmentCode} value={dept.DepartmentCode}>
                {dept.DepartmentName} - {dept.GrossSalary?.toLocaleString()} RWF
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="flex space-x-3 pt-4">
        <button type="submit" className="btn-primary">Save Employee</button>
        <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
      </div>
    </form>
  );
}

export default EmployeeForm;