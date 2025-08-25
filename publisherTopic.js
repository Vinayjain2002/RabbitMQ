import amqplib from 'amqplib';
import e from 'cors';

async function publihserTopic(params) {
    try{
         const connection = await amqplib.connect("amqp://localhost");
                const channel= await connection.createChannel();
        
                var EXCHANGE_NAME= "notification_Exchange";
                var exchange_type= "topic";
                const rounting_key= "order.placed";

                const message= {
                 message: "order placed successfully",
                 exchange_type: exchange_type,
                rounting_key: rounting_key
                };
                await channel.assertExchange(EXCHANGE_NAME,exchange_type, {
                    durable:false
                });
    
                channel.publish(EXCHANGE_NAME, rounting_key, Buffer.from(JSON.stringify(message)));
                console.log("Mail data sent successfully");
        
                setTimeout(()=>{
                    connection.close();
                }, 5000);
    }   
    catch(errr){
        console.log("ERROR" , errr);
    }
}




async function publisherTopicPayment(params) {
    try{
         const connection = await amqplib.connect("amqp://localhost");
                const channel= await connection.createChannel();
        
                var EXCHANGE_NAME= "notification_Exchange";
                var exchange_type= "topic";
                const rounting_key= "payment.processed";

                const message= {
                 message: "payment done successfully",
                 exchange_type: exchange_type,
                rounting_key: rounting_key
                };
                await channel.assertExchange(EXCHANGE_NAME,exchange_type, {
                    durable:false
                });
    
                channel.publish(EXCHANGE_NAME, rounting_key, Buffer.from(JSON.stringify(message)));
                console.log("Mail data sent successfully");
        
                setTimeout(()=>{
                    connection.close();
                }, 5000);
    }   
    catch(errr){
        console.log("ERROR" , errr);
    }
}


publihserTopic();