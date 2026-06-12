import axios from 'axios';
import crypto from 'crypto';
import { key, secretKey } from '../src/config.js';

const baseUrl = 'https://api.coindcx.com';

export const createOrder = async (
  side: "buy" | "sell",
  market: string,
  price: number,
  quantity: number,
  clientOrderId: string
): Promise<any> => {
  const body = {
    side,
    "order_type": "limit_order",
    market,
    "price_per_unit": price,
    "total_quantity": quantity,
    "timestamp": Math.floor(Date.now()),
    "client_order_id": clientOrderId
  };

  const payload = Buffer.from(JSON.stringify(body)).toString();
  const signature = crypto
    .createHmac('sha256', secretKey)
    .update(payload)
    .digest('hex');

  try {
    const response = await axios.post(
      baseUrl + '/exchange/v1/orders/create',
      body,
      {
        headers: {
          'X-AUTH-APIKEY': key,
          'X-AUTH-SIGNATURE': signature,
          'Content-Type': 'application/json'
        }
      }
    );
    
    console.log('Order created successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error while creating order:', error);
    throw error;
  }
};

export const cancelAll = async (market: string): Promise<any> => {
  const body = {
    "market": market,
    "timestamp": Math.floor(Date.now())
  };

  const payload = Buffer.from(JSON.stringify(body)).toString();
  const signature = crypto
    .createHmac('sha256', secretKey)
    .update(payload)
    .digest('hex');

  try {
    const response = await axios.post(
      baseUrl + '/exchange/v1/orders/cancel_all',
      body,
      {
        headers: {
          'X-AUTH-APIKEY': key,
          'X-AUTH-SIGNATURE': signature,
          'Content-Type': 'application/json'
        }
      }
    );
    
    console.log('All orders cancelled successfully');
    console.log('Response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error while cancelling orders:', error);
    throw error;
  }
};