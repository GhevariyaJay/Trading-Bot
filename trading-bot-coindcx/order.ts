const request = require('request');
const crypto = require('crypto');
import { key, secretKey } from './config.js';
const baseUrl = 'https://api.coindcx.com';

export const createOrder = (side: "buy" | "sell" , market: string , price: number, quantity: number, clientOrderId: string)=>{

    return new Promise((resolve) => {
        const body = {
       side ,
       "order_type" : "limit_order",
       market,
       "price_per_unit" : price,
       "total_quantity" : quantity,
       "timestamp" : Math.floor(Date.now()),
         "client_order_id" : clientOrderId

    }
    const payload = new Buffer(JSON.stringify(body)).toString();
    const signature = crypto.createHmac('sha256', secretKey).update(payload).digest('hex');

    const options = {
        url : baseUrl + '/exchange/v1/orders/create',
        headers : {
            'X-AUTH-APIKEY' : key,
            'X-AUTH-SIGNATURE' : signature,
        },
        json: true,
        body: body


    }

    request.post(options, function(error, response, body){
        if(error){
           console.log("Error while cancelling orders"); 
        }
        else{
            console.log(body);      
        }
        Promise.resolve();
    })
    })
    
}

export const cancelAll = (market: string) => {
    return new Promise((resolve) => {
    const body = {
       
        "market" : market,
        "timestamp" : Math.floor(Date.now())
    }
    const payload = new Buffer(JSON.stringify(body)).toString();
    const signature = crypto.createHmac('sha256', secretKey).update(payload).digest('hex');

    const options = {
        url : baseUrl + '/exchange/v1/orders/cancel_all',
        headers : {
            'X-AUTH-APIKEY' : key,
            'X-AUTH-SIGNATURE' : signature,
        },
        json: true,
        body: body
    }

    request.post(options, function(error, response, body){
        if(error){
           console.log("Error while cancelling orders"); 
        }
        else{
            console.log("All orders cancelled successfully");
            console.log(body);      
        }
        Promise.resolve();
        
    }
    )
    })
}



