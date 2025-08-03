const express = require('express');
const axios = require('axios');
const auth = require('../middlewares/auth');
const router = express.Router();

router.use(auth);

router.get('/trips', async (req, res) => {
  const response = await axios.get('http://admin-service:5002/trips');
  res.json(response.data);
});

router.get('/users', async (req, res) => {
  const response = await axios.get('http://admin-service:5002/users');
  res.json(response.data);
});

router.get('/bookings', async (req, res) => {
  const response = await axios.get('http://admin-service:5002/bookings');
  res.json(response.data);
});

module.exports = router;
