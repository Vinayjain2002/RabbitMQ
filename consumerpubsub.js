import amqplib from "amqplib";

async function recieveMessage() {
    try {
        const connection = await amqplib.connect("amqp://localhost");
        const channel = await connection.createChannel();

        // Ensure queue exists
        await channel.assertQueue("mail_queue", { durable: false });

        console.log(" [*] Waiting for messages in mail_queue...");

        channel.consume("mail_queue", (message) => {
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

recieveMessage();
