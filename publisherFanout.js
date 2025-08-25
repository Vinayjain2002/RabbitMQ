import amqplib from 'amqplib'

async function sendNewProductRelease(){
    try{
        const connection = await amqplib.connect("amqp://localhost");
        const channel= await connection.createChannel();
        
        var EXCHANGE_NAME= "newProduct";
        const messasge={
            to: "vinayjain@gmail.com",
            from: "rgjs",
            subject: "Hello",
            body: "Hello"
        };

        await channel.assertExchange(EXCHANGE_NAME, "fanout");
        channel.publish(EXCHANGE_NAME,"",Buffer.from(JSON.stringify(messasge)));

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

sendNewProductRelease();