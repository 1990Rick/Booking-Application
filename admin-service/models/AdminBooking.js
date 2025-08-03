const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  id: String,
  userId: String,
  tripId: Number,
  status: String
});

module.exports = mongoose.model('AdminBooking', bookingSchema);
