import amqplib from "amqplib";

async function recieveFirstMessage() {
    try {
        const connection = await amqplib.connect("amqp://localhost");
        const channel = await connection.createChannel();

        const EXCHANGE_NAME = "producer_exchange";
        const BindingKey = "send_message";

        // Ensure queue exists
        await channel.assertQueue("nonSubscribed_queue", { durable: true });

        console.log(" [*] Waiting for messages in mail_queue...");

        channel.consume("nonSubscribed_queue", (message) => {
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


async function recieveSecondMessage() {
    try {
        const connection = await amqplib.connect("amqp://localhost");
        const channel = await connection.createChannel();

        const EXCHANGE_NAME = "producer_exchange";
        const routing_key = "send_mail";

        // Ensure queue exists
        await channel.assertQueue("subscribed_queue", { durable: true });

        console.log(" [*] Waiting for messages in mail_queue...");

        channel.consume("subscribed_queue", (message) => {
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


recieveFirstMessage();
recieveSecondMessage();