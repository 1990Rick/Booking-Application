const amqp = require('amqplib');

let channel;

async function connectRabbitMQ() {
  const conn = await amqp.connect('amqp://rabbitmq');
  channel = await conn.createChannel();
  await channel.assertQueue('booking_events');
}

async function publishBooking(booking) {
  if (!channel) await connectRabbitMQ();
  channel.sendToQueue('booking_events', Buffer.from(JSON.stringify(booking)));
}

module.exports = { publishBooking };
