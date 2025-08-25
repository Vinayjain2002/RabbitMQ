import amqplib from 'amqplib'

async function sendFirstQueue(){
    try{
        const connection = await amqplib.connect("amqp://localhost");
        const channel= await connection.createChannel();
        
        var EXCHANGE_NAME= "MULTIPLE_QUEUE";
        var routing_key= "send_message";
        const messasge={
            to: "vinayjain@gmail.com",
            from: "rgjs",
            subject: "Hello",
            body: "Hello"
        };

        await channel.assertExchange(EXCHANGE_NAME, "direct");
        await channel.assertQueue("subscribed_queue", EXCHANGE_NAME, routing_key, {durable: true});
        await channel.bindQueue("subscribed_queue", EXCHANGE_NAME, routing_key);

        channel.publish(EXCHANGE_NAME, routing_key,Buffer.from(JSON.stringify(messasge)));

        console.log("the data send successfully");

        //Closing the connection 
        setTimeout(()=>{
            connection.close();
        }, 1000);
    }
    catch(err){
        console.log("Error occured", err);
    }
}

async function sendSecondQueue() {
  try{
        const connection = await amqplib.connect("amqp://localhost");
        const channel= await connection.createChannel();
        
        var EXCHANGE_NAME= "MULTIPLE_QUEUE";
        var routing_key= "non_subscribed";
        const messasge={
            to: "nonSubscribed@mail.com",
            from: "rgjs",
            subject: "Hello",
            body: "Hello"
        };

        await channel.assertExchange(EXCHANGE_NAME, "direct");
        await channel.assertQueue("nonSubscribed_queue", EXCHANGE_NAME, routing_key, {durable: true});
        await channel.bindQueue("nonSubscribed_queue", EXCHANGE_NAME, routing_key);

        channel.publish(EXCHANGE_NAME, routing_key,Buffer.from(JSON.stringify(messasge)));

        console.log("the data send successfully");

        //Closing the connection 
        setTimeout(()=>{
            connection.close();
        }, 1000);
    }
    catch(err){
        console.log("Error occured", err);
    }
}

sendFirstQueue();
