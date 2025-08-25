import amqp from "amqplib";

async function deleteQueue() {
  try {
    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    await channel.deleteQueue("mail_queue"); // delete another queue if needed

    console.log("Queues deleted successfully");

    await channel.close();
    await connection.close();
  } catch (err) {
    console.error("Error deleting queue:", err);
  }
}

deleteQueue();
