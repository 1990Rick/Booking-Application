const amqp = require('amqplib');

const QUEUE = 'booking_events';

async function listenForMessages() {
  try {
    const connection = await amqp.connect('amqp://rabbitmq');
    const channel = await connection.createChannel();
    await channel.assertQueue(QUEUE);

    console.log(`[✓] Listening for messages on queue: ${QUEUE}`);

    channel.consume(QUEUE, msg => {
      const booking = JSON.parse(msg.content.toString());
      console.log(`[📨] Received Booking Notification:`, booking);
      channel.ack(msg);

      // Optional: simulate notification
      sendNotification(booking);
    });

  } catch (error) {
    console.error('RabbitMQ connection failed', error);
    process.exit(1);
  }
}

function sendNotification(booking) {
  console.log(`[✅] Notification sent for booking ID ${booking.id} (User ${booking.userId})`);
}

listenForMessages();
