const express = require('express');
const app = express();
const sequelize = require('./config/db');
const routes = require('./routes');

app.use(express.json());
app.use('/', routes);

sequelize.sync().then(() => {
  app.listen(5001, () => console.log('Booking service running on port 5001'));
});
