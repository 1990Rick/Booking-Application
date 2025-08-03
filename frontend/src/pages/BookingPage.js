import React, { useState } from 'react';
import axios from 'axios';
import TripCard from '../components/TripCard';

export default function BookingPage() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [trips, setTrips] = useState([]);
  const [status, setStatus] = useState('');

  const search = async () => {
    const res = await axios.get(`/api/trips?from=${from}&to=${to}`);
    setTrips(res.data);
  };

  const book = async (tripId) => {
    const res = await axios.post('/api/bookings', { userId: 'u1', tripId });
    setStatus(`Booking ID: ${res.data.id} - Status: ${res.data.status}`);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Book a Trip</h1>
      <input value={from} onChange={e => setFrom(e.target.value)} placeholder="From" />
      <input value={to} onChange={e => setTo(e.target.value)} placeholder="To" />
      <button onClick={search}>Search</button>

      {trips.map(trip => (
        <TripCard key={trip.id} trip={trip} onBook={book} />
      ))}
      <p>{status}</p>
    </div>
  );
}
