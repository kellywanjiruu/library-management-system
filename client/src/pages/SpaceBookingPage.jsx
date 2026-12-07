import { useState } from 'react';

export default function SpaceBookingPage() {
  const [form, setForm] = useState({ spaceId: '', date: '', startTime: '', endTime: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ spaceId: '', date: '', startTime: '', endTime: '' });
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Book a Study Space</h2>
      {submitted && <p style={{ color: 'green' }}>Booking request submitted successfully!</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <select name="spaceId" value={form.spaceId} onChange={handleChange} required>
          <option value="">Select a study space</option>
          <option value="1">Room A (4 seats)</option>
          <option value="2">Room B (8 seats)</option>
          <option value="3">Silent Pod (2 seats)</option>
        </select>
        <input type="date" name="date" value={form.date} onChange={handleChange} required />
        <input type="time" name="startTime" value={form.startTime} onChange={handleChange} required />
        <input type="time" name="endTime" value={form.endTime} onChange={handleChange} required />
        <button type="submit">Request Booking</button>
      </form>
    </div>
  );
}
