import amqplib from "amqplib";


async function smsNotification() {
    try {
        const connection = await amqplib.connect("amqp://localhost");
        const channel = await connection.createChannel();

        const EXCHANGE_NAME = "newProduct";
        // Create a temporary (anonymous) queue
        const { queue } = await channel.assertQueue("", { exclusive: true });

        // Bind the queue to the exchange
        await channel.bindQueue(queue, EXCHANGE_NAME, "");

        console.log(`📡 Waiting for SMS notifications from exchange: ${EXCHANGE_NAME}`);

        // Consume messages
        channel.consume(queue, (message) => {
            if (message !== null) {
                const parsedMessage = JSON.parse(message.content.toString());
                console.log("📩 Received SMS Notification:", parsedMessage);

                // Acknowledge message
                channel.ack(message);
            }
        });
    } catch (err) {
        console.error("❌ Error in consumer:", err);
    }
}


async function emailNotification() {
    try {
        const connection = await amqplib.connect("amqp://localhost");
        const channel = await connection.createChannel();

        const EXCHANGE_NAME = "newProduct";
        // Ensure queue exists
         const { queue } = await channel.assertQueue("", { exclusive: true });
        channel.bindQueue(queue, EXCHANGE_NAME, "");
        console.log(" [*] Waiting for messages in mail_queue...");

        channel.consume(queue, (message) => {
            if (message !== null) {
                const parsedMessage = JSON.parse(message.content.toString());
                console.log("📩 Received:", parsedMessage);

                // Acknowledge the message
                channel.ack(message);
            }
        });
    } catch (err) {
        console.log("❌ Error in consumer:", err);
    }
}


smsNotification();
emailNotification();
