const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const authRoutes = require('./routes/authRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api', bookingRoutes);
app.use('/admin', adminRoutes);
app.use('/auth', authRoutes);

app.listen(8000, () => console.log('Gateway running on port 8000'));
