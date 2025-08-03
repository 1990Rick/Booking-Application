const AdminTrip = require('../models/AdminTrip');
const AdminUser = require('../models/AdminUser');
const AdminBooking = require('../models/AdminBooking');

exports.getTrips = async (req, res) => {
  const trips = await AdminTrip.find();
  res.json(trips);
};

exports.getUsers = async (req, res) => {
  const users = await AdminUser.find();
  res.json(users);
};

exports.getBookings = async (req, res) => {
  const bookings = await AdminBooking.find();
  res.json(bookings);
};
