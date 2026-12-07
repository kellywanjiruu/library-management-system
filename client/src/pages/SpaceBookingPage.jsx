import { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

export default function SpaceBookingPage() {
  const { token } = useContext(AuthContext);
  const [form, setForm] = useState({ spaceId: '1', date: '', startTime: '', endTime: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    // Basic validation: End time must be after start time
    if (form.startTime >= form.endTime) {
      setStatus({ type: 'error', message: 'End time must be after start time.' });
      return;
    }

    setLoading(true);
    try {
      // Send POST request to your Week 5 backend
      await axios.post(`${import.meta.env.VITE_API_URL}/bookings`, 
        {
          spaceId: Number(form.spaceId),
          date: new Date(form.date).toISOString(),
          startTime: form.startTime,
          endTime: form.endTime
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setStatus({ type: 'success', message: 'Booking confirmed successfully!' });
      setForm({ spaceId: '1', date: '', startTime: '', endTime: '' }); // Reset form
    } catch (error) {
      // This will catch the 409 Conflict if the space is double-booked
      setStatus({ 
        type: 'error', 
        message: error.response?.data?.message || 'Failed to create booking. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Book a Study Space</h2>
      
      {status.message && (
        <p style={{ color: status.type === 'success' ? 'green' : 'red', fontWeight: 'bold' }}>
          {status.message}
        </p>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <label>Select Space:</label>
        <select name="spaceId" value={form.spaceId} onChange={handleChange} required>
          <option value="1">Room A (4 seats)</option>
          <option value="2">Room B (8 seats)</option>
        </select>

        <label>Date:</label>
        <input type="date" name="date" value={form.date} onChange={handleChange} required />
        
        <label>Start Time:</label>
        <input type="time" name="startTime" value={form.startTime} onChange={handleChange} required />
        
        <label>End Time:</label>
        <input type="time" name="endTime" value={form.endTime} onChange={handleChange} required />
        
        <button type="submit" disabled={loading} style={{ padding: '0.5rem', cursor: 'pointer' }}>
          {loading ? 'Booking...' : 'Request Booking'}
        </button>
      </form>
    </div>
  );
}
