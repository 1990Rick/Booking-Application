const express = require('express');
const axios = require('axios');
const router = express.Router();

router.get('/trips', async (req, res) => {
  const { from, to } = req.query;
  const response = await axios.get(`http://booking-service:5001/trips?from=${from}&to=${to}`);
  res.json(response.data);
});

router.post('/bookings', async (req, res) => {
  const response = await axios.post('http://booking-service:5001/bookings', req.body);
  res.json(response.data);
});

module.exports = router;
