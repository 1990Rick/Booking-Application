const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Booking = sequelize.define('Booking', {
  userId: DataTypes.STRING,
  tripId: DataTypes.INTEGER,
  status: {
    type: DataTypes.STRING,
    defaultValue: 'confirmed'
  }
});

module.exports = Booking;
