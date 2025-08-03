const express = require('express');
const router = express.Router();
const { getTrips, createBooking } = require('../controllers/bookingController');

router.get('/trips', getTrips);
router.post('/bookings', createBooking);

module.exports = router;
