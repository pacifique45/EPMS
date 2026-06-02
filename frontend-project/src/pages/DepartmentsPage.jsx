import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Search, ArrowLeft, Building2, Users, DollarSign, MapPin } from 'lucide-react';
import { departmentAPI } from '../services/api';
import toast from 'react-hot-toast';

function DepartmentsPage() {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingDept, setEditingDept] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    manager: '',
    employeeCount: '',
    budget: '',
    location: '',
    description: ''
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const response = await departmentAPI.getAll();
      setDepartments(response.data);
    } catch (error) {
      console.error('Error fetching departments:', error);
      toast.error('Failed to fetch departments');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingDept) {
        await departmentAPI.update(editingDept.id, formData);
        toast.success('Department updated successfully!');
      } else {
        await departmentAPI.create(formData);
        toast.success('Department added successfully!');
      }
      fetchDepartments();
      setShowModal(false);
      setEditingDept(null);
      setFormData({ name: '', manager: '', employeeCount: '', budget: '', location: '', description: '' });
    } catch (error) {
      toast.error(error.response?.data?.error || 'Operation failed');
    }
  };

  const handleEdit = (dept) => {
    setEditingDept(dept);
    setFormData(dept);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        await departmentAPI.delete(id);
        toast.success('Department deleted successfully!');
        fetchDepartments();
      } catch (error) {
        toast.error('Failed to delete department');
      }
    }
  };

  const filteredDepartments = departments.filter(dept =>
    dept.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.manager?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
            <ArrowLeft size={20} />
            Back to Dashboard
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Departments</h1>
            <p className="text-gray-600 mt-1">Manage all departments in the organization</p>
          </div>
        </div>
        <button onClick={() => { setEditingDept(null); setFormData({ name: '', manager: '', employeeCount: '', budget: '', location: '', description: '' }); setShowModal(true); }} 
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={20} /> Add Department
        </button>
      </div>

      <div className="bg-white rounded-lg shadow mb-6 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input type="text" placeholder="Search departments by name, manager or location..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDepartments.map((dept) => (
          <div key={dept.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-blue-100 p-3 rounded-lg"><Building2 className="text-blue-600" size={24} /></div>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(dept)} className="text-blue-600 hover:text-blue-800"><Edit size={18} /></button>
                <button onClick={() => handleDelete(dept.id)} className="text-red-600 hover:text-red-800"><Trash2 size={18} /></button>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{dept.name}</h3>
            <p className="text-sm text-gray-600 mb-2">Manager: {dept.manager}</p>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
              <MapPin size={14} /><span>{dept.location}</span>
            </div>
            <div className="flex justify-between items-center mt-4 pt-4 border-t">
              <div className="flex items-center gap-2"><Users size={16} className="text-gray-400" /><span className="text-sm text-gray-600">{dept.employeeCount || 0} Employees</span></div>
              <div className="flex items-center gap-2"><DollarSign size={16} className="text-gray-400" /><span className="text-sm font-semibold text-blue-600">${parseInt(dept.budget).toLocaleString()}</span></div>
            </div>
            {dept.description && <div className="mt-2 text-xs text-gray-500">{dept.description}</div>}
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-md p-6">
            <h2 className="text-xl font-bold mb-4">{editingDept ? 'Edit Department' : 'Add Department'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <input type="text" name="name" placeholder="Department Name" value={formData.name} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
                <input type="text" name="manager" placeholder="Manager Name" value={formData.manager} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
                <input type="number" name="employeeCount" placeholder="Number of Employees" value={formData.employeeCount} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
                <input type="number" name="budget" placeholder="Budget" value={formData.budget} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
                <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
                <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" rows="3"></textarea>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">{editingDept ? 'Update' : 'Add'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default DepartmentsPage;