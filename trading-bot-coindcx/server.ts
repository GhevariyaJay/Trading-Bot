import express from 'express';
import cors from 'cors';
import DepthManager from '../trading-bot-coindcx/src/DepthManager.js';
import { createOrder, cancelAll } from '../trading-bot-coindcx/src/order.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const solInr = new DepthManager('B-XAI_INR');
const usdtInr = new DepthManager('B-USDT_INR');
const solUsdt = new DepthManager('B-XAI_USDT');

app.get('/api/prices', async (req, res) => {
  const sol = await solInr.getRelevantDepth();
  const usdt = await usdtInr.getRelevantDepth();
  const solUs = await solUsdt.getRelevantDepth();
  
  res.json({
    solInr: sol,
    usdtInr: usdt,
    solUsdt: solUs
  });
});

app.post('/api/start', async (req, res) => {
  const sol = await solInr.getRelevantDepth();
  const price = sol.highestBid + 0.01;
  const result = await createOrder("buy", "XAIINR", price, 1, Math.random().toString());
  res.json({ success: true, order: result });
});

app.post('/api/cancel', async (req, res) => {
  await cancelAll("XAIINR");
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Backend API running on http://localhost:${PORT}`);
});