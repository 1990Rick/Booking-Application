import React from 'react';

export default function TripCard({ trip, onBook }) {
  return (
    <div style={{ border: '1px solid black', margin: '10px', padding: '10px' }}>
      <h4>{trip.name}</h4>
      <p>From: {trip.from}</p>
      <p>To: {trip.to}</p>
      <button onClick={() => onBook(trip.id)}>Book Now</button>
    </div>
  );
}
