import amqplib from 'amqplib'
import { Query } from 'mongoose';

async function recievePayment() {
        try{
 const connection = await amqplib.connect("amqp://localhost");
        const channel= await connection.createChannel();
        var EXCHANGE_NAME= "notification_Exchange";
        const queue= "order_queue";
        await channel.assertExchange(EXCHANGE_NAME, "topic", {durable: false});
        await channel.assertQueue(queue, {durable: false});

        await channel.bindQueue(queue, EXCHANGE_NAME, "order.*",{
            durable: false
        })
        console.log("waiting for message");
        channel.consume(
            queue,
            (msg)=>{
                if(msg!= null){
                    console.log('Order notification recieved');
                }
            },
            {noAck: false}
            )
        }
        catch(err){
            console.log("the error is defined as the", err);
        }
}

async function recieveNotification() {
        try{
 const connection = await amqplib.connect("amqp://localhost");
        const channel= await connection.createChannel();
        var EXCHANGE_NAME= "notification_Exchange";
        const queue= "notification_queue";
        await channel.assertExchange(EXCHANGE_NAME, "topic", {durable: false});
        await channel.assertQueue(queue, {durable: false});

        await channel.bindQueue(queue, EXCHANGE_NAME, "payment.*",{
            durable: false
        })
        console.log("waiting for message");
        channel.consume(
            queue,
            (msg)=>{
                if(msg!= null){
                    console.log('Payment notification recieved');
                }
            },
            {noAck: false}
            )
        }
        catch(err){
            console.log("the error is defined as the", err);
        }
}
recievePayment();
recieveNotification();