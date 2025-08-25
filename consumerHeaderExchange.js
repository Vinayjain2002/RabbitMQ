import amqplib from 'amqplib'

const consumeNewVideoNotification= async()=>{
    try{
        const connection= await amqplib.connect("amqp://localhost");
        const channel= await connection.createChannel();

        const exchange= "header_exchange";
        const exchangeType= "headers";

        await channel.assertExchange(exchange, exchangeType, {durable: true});
        const q= await channel.assertQueue("", {exclusive: true});
        console.log("Waiting for a new video notification");

        // here the empty string defines that the exchange key is defined as the empty string
        await channel.bindQueue(q.queue, exchange,"", {
            "x-match": "all",
            "notification-type": "new_video"
        });

        channel.consume(q.queue, (msg)=>{
            if(msg != null){
                const message=msg.content.toString();
                console.log("Recieved new video notification", message);
                channel.ack(msg);
            }
        })
    }
    catch(err){
        console.log("Error", err);
    }
}

consumeNewVideoNotification();
