import amqplib from 'amqplib';

async function sendDataUsingHeaders(){
    try{
        const connection= await amqplib.connect("amqp://localhost");
        const channel= await connection.createChannel();

        const exchange= "header_exchange";
        const exchangeType= "headers";
        const message= {
            "name": "Vinay jain just send it"
        }
        await channel.assertExchange(exchange, exchangeType, {durable: true});
        // channel.publish(exchange, "", Buffer.from(JSON.stringify(message)), {
        //     persistent: true,
        //     headers: {
        //         "notification-type": "new_video"
        //     }
        // });
         channel.publish(exchange, "", Buffer.from(JSON.stringify(message)), {
    persistent: true,
    headers: { "notification-type": "new_video" }
});
        console.log("Sent notification with the headers");
        setTimeout(()=>{  
            connection.close();
        }, 5000);
    }   
    catch(err){
        console.log("Error", err);
    }
}

sendDataUsingHeaders();