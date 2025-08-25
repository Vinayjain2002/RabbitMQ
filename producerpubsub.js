import ampqplib from 'amqplib';

async function sendEmail(){
    try{
        const connection = await ampqplib.connect("amqp://localhost");
        const channel= await connection.createChannel();

        var EXCHANGE_NAME= "producer_exchange";
        var routing_key= "send_mail";
        const message= {
            to: "rahul@gamil.com",
            from: "harish@gmail.com",
            subject: "Hello IP email",
            body: "Hello Rahul from the vinay Jain"
        };
        await channel.assertExchange(EXCHANGE_NAME, "direct", {
            durable:false
        });

        await channel.assertQueue("mail_queue", {durable: false});

        await channel.bindQueue("mail_queue", EXCHANGE_NAME, routing_key);


        channel.publish(EXCHANGE_NAME, routing_key, Buffer.from(JSON.stringify(message)));
        console.log("Mail data sent successfully");

        setTimeout(()=>{
            connection.close();
        }, 5000);
    }
    
    catch(err){
        console.log("error occured during the creation of the producer");
        console.error(err);
    }
}

sendEmail();
export default sendEmail;