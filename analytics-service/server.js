const amqp = require('amqplib');

const routeStats = {};
const QUEUE = 'booking_events';

async function startAnalytics() {
  try {
    const connection = await amqp.connect('amqp://rabbitmq');
    const channel = await connection.createChannel();
    await channel.assertQueue(QUEUE);

    console.log(`[📊] Analytics service listening to ${QUEUE}...`);

    channel.consume(QUEUE, msg => {
      const booking = JSON.parse(msg.content.toString());
      const tripId = booking.tripId;

      if (!routeStats[tripId]) routeStats[tripId] = 0;
      routeStats[tripId]++;

      console.log(`[📈] Trip ${tripId} → Total Bookings: ${routeStats[tripId]}`);
      channel.ack(msg);
    });

  } catch (err) {
    console.error('❌ Analytics service failed:', err);
    process.exit(1);
  }
}

startAnalytics();
