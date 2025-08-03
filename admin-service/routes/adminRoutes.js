const express = require('express');
const router = express.Router();
const { getTrips, getUsers, getBookings } = require('../controllers/adminController');

router.get('/trips', getTrips);
router.get('/users', getUsers);
router.get('/bookings', getBookings);

module.exports = router;
