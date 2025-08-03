const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('bookings', 'user', 'password', {
  host: 'postgres',
  dialect: 'postgres',
});

module.exports = sequelize;
