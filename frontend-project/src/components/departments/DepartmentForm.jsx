import React, { useState } from 'react';

function DepartmentForm({ onSubmit, onCancel, initialData = {} }) {
  const [formData, setFormData] = useState({
    DepartmentCode: initialData.DepartmentCode || '',
    DepartmentName: initialData.DepartmentName || '',
    GrossSalary: initialData.GrossSalary || ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="input-label">Department Code *</label>
          <input
            type="text"
            name="DepartmentCode"
            value={formData.DepartmentCode}
            onChange={handleChange}
            className="input-field"
            placeholder="e.g., HR"
            required
            disabled={!!initialData.DepartmentCode}
          />
        </div>
        
        <div>
          <label className="input-label">Department Name *</label>
          <input
            type="text"
            name="DepartmentName"
            value={formData.DepartmentName}
            onChange={handleChange}
            className="input-field"
            placeholder="e.g., Human Resources"
            required
          />
        </div>
        
        <div>
          <label className="input-label">Gross Salary (RWF) *</label>
          <input
            type="number"
            name="GrossSalary"
            value={formData.GrossSalary}
            onChange={handleChange}
            className="input-field"
            placeholder="e.g., 500000"
            required
          />
        </div>
      </div>
      
      <div className="flex space-x-3 pt-4">
        <button type="submit" className="btn-primary">Save Department</button>
        <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
      </div>
    </form>
  );
}

export default DepartmentForm;