const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  id: Number,
  name: String,
  from: String,
  to: String
});

module.exports = mongoose.model('AdminTrip', tripSchema);
