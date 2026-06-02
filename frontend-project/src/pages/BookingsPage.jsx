import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, User, Car, CheckCircle, XCircle, Search, Filter, DollarSign, ArrowLeft, Plus } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

function BookingsPage() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [parkingSpots, setParkingSpots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [formData, setFormData] = useState({
    spotNumber: '',
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    startTime: '',
    endTime: '',
    duration: '',
    totalAmount: '',
    status: 'Active'
  });

  const API_URL = 'http://localhost:5000/api';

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
    fetchBookings();
    fetchParkingSpots();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_URL}/bookings`, getAuthHeaders());
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast.error('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const fetchParkingSpots = async () => {
    try {
      const response = await axios.get(`${API_URL}/parking-spots`, getAuthHeaders());
      setParkingSpots(response.data);
    } catch (error) {
      console.error('Error fetching parking spots:', error);
    }
  };

  const calculateDurationAndAmount = (start, end, spotNumber) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const duration = (endDate - startDate) / (1000 * 60 * 60);
    const spot = parkingSpots.find(s => s.spotNumber === spotNumber);
    const rate = spot?.pricePerHour || 2.5;
    const totalAmount = duration * rate;
    return { duration: duration.toFixed(1), totalAmount: totalAmount.toFixed(2) };
  };

  const handleSpotChange = (e) => {
    const spotNumber = e.target.value;
    setFormData({ ...formData, spotNumber });
    if (formData.startTime && formData.endTime) {
      const { duration, totalAmount } = calculateDurationAndAmount(formData.startTime, formData.endTime, spotNumber);
      setFormData(prev => ({ ...prev, spotNumber, duration, totalAmount }));
    }
  };

  const handleDateTimeChange = (e) => {
    const { name, value } = e.target;
    const updatedForm = { ...formData, [name]: value };
    setFormData(updatedForm);
    
    if (updatedForm.startTime && updatedForm.endTime && updatedForm.spotNumber) {
      const { duration, totalAmount } = calculateDurationAndAmount(
        updatedForm.startTime, 
        updatedForm.endTime, 
        updatedForm.spotNumber
      );
      setFormData(prev => ({ ...prev, duration, totalAmount }));
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.spotNumber || !formData.customerName || !formData.customerEmail || !formData.startTime || !formData.endTime) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    // Calculate duration and amount if not already calculated
    let duration = formData.duration;
    let totalAmount = formData.totalAmount;
    
    if (!duration || !totalAmount) {
      const calculated = calculateDurationAndAmount(formData.startTime, formData.endTime, formData.spotNumber);
      duration = calculated.duration;
      totalAmount = calculated.totalAmount;
    }
    
    const bookingData = {
      spotNumber: formData.spotNumber,
      customerName: formData.customerName,
      customerEmail: formData.customerEmail,
      customerPhone: formData.customerPhone || '',
      startTime: formData.startTime,
      endTime: formData.endTime,
      duration: parseFloat(duration),
      totalAmount: parseFloat(totalAmount),
      status: 'Active'
    };
    
    console.log('Sending booking data:', bookingData);
    
    try {
      const response = await axios.post(`${API_URL}/bookings`, bookingData, getAuthHeaders());
      console.log('Response:', response.data);
      toast.success('Booking created successfully!');
      fetchBookings();
      setShowModal(false);
      setFormData({
        spotNumber: '',
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        startTime: '',
        endTime: '',
        duration: '',
        totalAmount: '',
        status: 'Active'
      });
    } catch (error) {
      console.error('Error details:', error.response?.data);
      toast.error(error.response?.data?.error || 'Failed to create booking');
    }
  };

  const handleCancelBooking = async (id) => {
    if (window.confirm('Cancel this booking?')) {
      try {
        await axios.put(`${API_URL}/bookings/${id}`, { status: 'Cancelled' }, getAuthHeaders());
        toast.success('Booking cancelled');
        fetchBookings();
      } catch (error) {
        toast.error('Failed to cancel booking');
      }
    }
  };

  const handleCompleteBooking = async (id) => {
    try {
      await axios.put(`${API_URL}/bookings/${id}`, { status: 'Completed' }, getAuthHeaders());
      toast.success('Booking completed');
      fetchBookings();
    } catch (error) {
      toast.error('Failed to complete booking');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Completed': return 'bg-blue-100 text-blue-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          booking.spotNumber?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || booking.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: bookings.length,
    active: bookings.filter(b => b.status === 'Active').length,
    completed: bookings.filter(b => b.status === 'Completed').length,
    cancelled: bookings.filter(b => b.status === 'Cancelled').length,
    revenue: bookings.filter(b => b.status === 'Completed').reduce((sum, b) => sum + (parseFloat(b.totalAmount) || 0), 0)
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
            <h1 className="text-2xl font-bold text-gray-800">Bookings Management</h1>
            <p className="text-gray-600">Manage all parking bookings</p>
          </div>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <Plus size={20} /> New Booking
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-3"><p className="text-xs text-gray-500">Total</p><p className="text-xl font-bold text-blue-600">{stats.total}</p></div>
        <div className="bg-white rounded-lg shadow p-3"><p className="text-xs text-gray-500">Active</p><p className="text-xl font-bold text-green-600">{stats.active}</p></div>
        <div className="bg-white rounded-lg shadow p-3"><p className="text-xs text-gray-500">Completed</p><p className="text-xl font-bold text-blue-600">{stats.completed}</p></div>
        <div className="bg-white rounded-lg shadow p-3"><p className="text-xs text-gray-500">Cancelled</p><p className="text-xl font-bold text-red-600">{stats.cancelled}</p></div>
        <div className="bg-white rounded-lg shadow p-3"><p className="text-xs text-gray-500">Revenue</p><p className="text-xl font-bold text-green-600">${stats.revenue}</p></div>
      </div>

      <div className="bg-white rounded-lg shadow mb-6 p-4">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input type="text" placeholder="Search by customer or spot..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg" />
          </div>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="px-3 py-2 border rounded-lg">
            <option value="all">All</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Spot</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Customer</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Start Time</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Duration</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Amount</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map((booking) => (
              <tr key={booking.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-medium">{booking.spotNumber}</td>
                <td className="px-4 py-3">
                  <div className="font-medium text-sm">{booking.customerName}</div>
                  <div className="text-xs text-gray-500">{booking.customerEmail}</div>
                  {booking.customerPhone && <div className="text-xs text-gray-400">{booking.customerPhone}</div>}
                </td>
                <td className="px-4 py-3 text-sm">{new Date(booking.startTime).toLocaleString()}</td>
                <td className="px-4 py-3 text-sm">{booking.duration} hrs</td>
                <td className="px-4 py-3 text-sm font-semibold">${booking.totalAmount}</td>
                <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(booking.status)}`}>{booking.status}</span></td>
                <td className="px-4 py-3">
                  {booking.status === 'Active' && (
                    <>
                      <button onClick={() => handleCompleteBooking(booking.id)} className="text-green-600 mr-2" title="Complete"><CheckCircle size={18} /></button>
                      <button onClick={() => handleCancelBooking(booking.id)} className="text-red-600" title="Cancel"><XCircle size={18} /></button>
                    </>
                  )}
                  {booking.status === 'Completed' && <span className="text-green-600 text-sm">✓ Done</span>}
                  {booking.status === 'Cancelled' && <span className="text-red-600 text-sm">✗ Cancelled</span>}
                 </td>
               </tr>
            ))}
            {filteredBookings.length === 0 && (
              <tr><td colSpan="7" className="text-center py-8 text-gray-500">No bookings found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-md p-6">
            <h2 className="text-xl font-bold mb-4">Create New Booking</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-3">
                <select name="spotNumber" onChange={handleSpotChange} value={formData.spotNumber} className="w-full px-3 py-2 border rounded-lg" required>
                  <option value="">Select Parking Spot</option>
                  {parkingSpots.filter(spot => spot.status === 'Available').map(spot => (
                    <option key={spot.id} value={spot.spotNumber}>
                      {spot.spotNumber} - {spot.location} (${spot.pricePerHour}/hr)
                    </option>
                  ))}
                </select>
                
                <input type="text" name="customerName" placeholder="Customer Name *" value={formData.customerName} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
                <input type="email" name="customerEmail" placeholder="Email Address *" value={formData.customerEmail} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" required />
                <input type="tel" name="customerPhone" placeholder="Phone Number" value={formData.customerPhone} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg" />
                <input type="datetime-local" name="startTime" value={formData.startTime} onChange={handleDateTimeChange} className="w-full px-3 py-2 border rounded-lg" required />
                <input type="datetime-local" name="endTime" value={formData.endTime} onChange={handleDateTimeChange} className="w-full px-3 py-2 border rounded-lg" required />
                
                {formData.duration && (
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Duration: <span className="font-semibold">{formData.duration} hours</span></p>
                    <p className="text-sm text-gray-600">Total Amount: <span className="font-semibold text-green-600">${formData.totalAmount}</span></p>
                  </div>
                )}
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Create Booking</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookingsPage;