const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Trip = sequelize.define('Trip', {
  name: DataTypes.STRING,
  from: DataTypes.STRING,
  to: DataTypes.STRING,
});

module.exports = Trip;
