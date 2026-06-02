import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, Plus, Edit, Trash2, MapPin, CheckCircle, XCircle, Clock, Search, Filter, ArrowLeft } from 'lucide-react';
import { parkingSpotAPI } from '../services/api';
import toast from 'react-hot-toast';

function ParkingSpotsPage() {
  const navigate = useNavigate();
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSpot, setEditingSpot] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [formData, setFormData] = useState({
    spotNumber: '',
    location: '',
    type: 'Standard',
    status: 'Available',
    pricePerHour: ''
  });

  useEffect(() => {
    fetchSpots();
  }, []);

  const fetchSpots = async () => {
    try {
      const response = await parkingSpotAPI.getAll();
      setSpots(response.data);
    } catch (error) {
      console.error('Error fetching parking spots:', error);
      toast.error('Failed to fetch parking spots');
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
      if (editingSpot) {
        await parkingSpotAPI.update(editingSpot.id, formData);
        toast.success('Parking spot updated successfully!');
      } else {
        await parkingSpotAPI.create(formData);
        toast.success('Parking spot added successfully!');
      }
      fetchSpots();
      setShowModal(false);
      setEditingSpot(null);
      setFormData({ spotNumber: '', location: '', type: 'Standard', status: 'Available', pricePerHour: '' });
    } catch (error) {
      toast.error(error.response?.data?.error || 'Operation failed');
    }
  };

  const handleEdit = (spot) => {
    setEditingSpot(spot);
    setFormData(spot);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this parking spot?')) {
      try {
        await parkingSpotAPI.delete(id);
        toast.success('Parking spot deleted successfully!');
        fetchSpots();
      } catch (error) {
        toast.error('Failed to delete parking spot');
      }
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Available': return 'bg-green-100 text-green-800';
      case 'Occupied': return 'bg-red-100 text-red-800';
      case 'Reserved': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredSpots = spots.filter(spot => {
    const matchesSearch = spot.spotNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          spot.location?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || spot.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: spots.length,
    available: spots.filter(s => s.status === 'Available').length,
    occupied: spots.filter(s => s.status === 'Occupied').length,
    reserved: spots.filter(s => s.status === 'Reserved').length
  };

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
            <h1 className="text-2xl font-bold text-gray-800">Parking Spots</h1>
            <p className="text-gray-600">Manage all parking spots in the system</p>
          </div>
        </div>
        <button onClick={() => { setEditingSpot(null); setFormData({ spotNumber: '', location: '', type: 'Standard', status: 'Available', pricePerHour: '' }); setShowModal(true); }} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={20} /> Add Parking Spot
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-4"><div className="flex items-center justify-between"><Car className="text-blue-600" /><span className="text-2xl font-bold text-blue-600">{stats.total}</span></div><p className="text-gray-600 text-sm mt-2">Total Spots</p></div>
        <div className="bg-white rounded-lg shadow p-4"><div className="flex items-center justify-between"><CheckCircle className="text-green-600" /><span className="text-2xl font-bold text-green-600">{stats.available}</span></div><p className="text-gray-600 text-sm mt-2">Available</p></div>
        <div className="bg-white rounded-lg shadow p-4"><div className="flex items-center justify-between"><XCircle className="text-red-600" /><span className="text-2xl font-bold text-red-600">{stats.occupied}</span></div><p className="text-gray-600 text-sm mt-2">Occupied</p></div>
        <div className="bg-white rounded-lg shadow p-4"><div className="flex items-center justify-between"><Clock className="text-yellow-600" /><span className="text-2xl font-bold text-yellow-600">{stats.reserved}</span></div><p className="text-gray-600 text-sm mt-2">Reserved</p></div>
      </div>

      <div className="bg-white rounded-lg shadow mb-6 p-4">
        <div className="flex gap-4">
          <div className="flex-1 relative"><Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} /><input type="text" placeholder="Search by spot number or location..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg" /></div>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2 border rounded-lg"><option value="all">All Status</option><option value="Available">Available</option><option value="Occupied">Occupied</option><option value="Reserved">Reserved</option></select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredSpots.map((spot) => (
          <div key={spot.id} className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition">
            <div className="flex justify-between items-start mb-3"><div className="flex items-center gap-2"><Car className="text-blue-600" /><h3 className="text-lg font-bold">{spot.spotNumber}</h3></div><div><button onClick={() => handleEdit(spot)} className="text-blue-600 mr-2"><Edit size={18} /></button><button onClick={() => handleDelete(spot.id)} className="text-red-600"><Trash2 size={18} /></button></div></div>
            <div className="space-y-2"><div className="flex items-center gap-2 text-sm text-gray-600"><MapPin size={14} /><span>{spot.location}</span></div><div><span className="text-xs text-gray-500">Type:</span><span className="text-sm ml-2">{spot.type}</span></div><div><span className="text-xs text-gray-500">Price:</span><span className="text-sm font-semibold text-green-600 ml-2">${spot.pricePerHour}/hour</span></div></div>
            <div className="mt-3 pt-3 border-t"><span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(spot.status)}`}>{spot.status}</span></div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-md p-6">
            <h2 className="text-xl font-bold mb-4">{editingSpot ? 'Edit Parking Spot' : 'Add Parking Spot'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <input type="text" name="spotNumber" placeholder="Spot Number (e.g., A01)" value={formData.spotNumber} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
                <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
                <select name="type" value={formData.type} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg"><option>Standard</option><option>VIP</option><option>Electric</option><option>Handicap</option></select>
                <select name="status" value={formData.status} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg"><option>Available</option><option>Occupied</option><option>Reserved</option></select>
                <input type="number" name="pricePerHour" placeholder="Price per Hour ($)" value={formData.pricePerHour} onChange={handleChange} step="0.5" className="w-full px-3 py-2 border rounded-lg" required />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">{editingSpot ? 'Update' : 'Add'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ParkingSpotsPage;