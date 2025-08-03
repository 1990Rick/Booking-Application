import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminDashboard() {
  const [trips, setTrips] = useState([]);
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetch = async () => {
      const res1 = await axios.get('/admin/trips', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const res2 = await axios.get('/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const res3 = await axios.get('/admin/bookings', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTrips(res1.data);
      setUsers(res2.data);
      setBookings(res3.data);
    };
    fetch();
  }, [token]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Trips</h2>
      {trips.map(t => <pre key={t.id}>{JSON.stringify(t)}</pre>)}

      <h2>Users</h2>
      {users.map(u => <pre key={u.id}>{JSON.stringify(u)}</pre>)}

      <h2>Bookings</h2>
      {bookings.map(b => <pre key={b.id}>{JSON.stringify(b)}</pre>)}
    </div>
  );
}
