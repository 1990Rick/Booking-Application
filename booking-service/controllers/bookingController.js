const Trip = require('../models/Trip');
const Booking = require('../models/Booking');
const { publishBooking } = require('../events/publisher');

exports.getTrips = async (req, res) => {
  const { from, to } = req.query;
  const trips = await Trip.findAll({ where: { from, to } });
  res.json(trips);
};

exports.createBooking = async (req, res) => {
  const { userId, tripId } = req.body;
  const booking = await Booking.create({ userId, tripId });
  await publishBooking(booking);
  res.json(booking);
};