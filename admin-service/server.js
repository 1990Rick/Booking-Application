const express = require('express');
const mongoose = require('mongoose');
const adminRoutes = require('./routes/adminRoutes');
const prometheusMetrics = require('./metrics/prometheus');

const app = express();
app.use(express.json());

app.use('/', adminRoutes);
app.use('/', prometheusMetrics);

mongoose.connect('mongodb://mongo:27017/admin').then(() => {
  app.listen(5002, () => console.log('Admin service running on port 5002'));
});
