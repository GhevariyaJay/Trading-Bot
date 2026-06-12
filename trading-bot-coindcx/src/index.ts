import  DepthManager  from './DepthManager.js';
// import { cancelAll, createOrder } from '../src/order.js';

const solInMarket = new DepthManager('B-SOL_INR'); //B-sol_usdt

const usdtInMarket = new DepthManager('B-USDT_INR');

const solUsdtMarket = new DepthManager('B-SOL_USDT');

setInterval(async () => {
    const solDepth = await solInMarket.getRelevantDepth();
    const usdtDepth = await usdtInMarket.getRelevantDepth();
    const solUsdtDepth = await solUsdtMarket.getRelevantDepth();
    
    console.log(solDepth);
    console.log(usdtDepth);
    console.log(solUsdtDepth);
    
    const canGetInr = solDepth.lowestAsk - 0.001;
    const canGetUsdt = canGetInr / usdtDepth.lowestAsk;
    const canGetSol = canGetUsdt / solUsdtDepth.lowestAsk;
    console.log(`You can convert ${1} SOL into ${canGetSol} SOL`);

    //Buy sol for inr, sell sol for usdr, sell usdt for inr
    const initialInr = solDepth.highestBid + 0.001;
    const canGetusdt2 = solUsdtDepth.highestBid;
    const canGetInr2 = canGetusdt2 * usdtDepth.highestBid;
   

    console.log(`You can convert ${initialInr} SOL into ${canGetInr2} INR`);
}, 2000 );

async function main() {
    const highestBid = await solInMarket.getRelevantDepth();
    console.log(`Placing order for ${highestBid.highestBid + 0.01}`);
   // await createOrder("buy", "SOLINR", (parseFloat(highestBid.highestBid + 0.01).toFixed(3)), 1, Math.random().toString());
    await new Promise((r) => setTimeout(r, 10000));
  //  await cancelAll("SOLINR");
    await new Promise((r) => setTimeout(r, 1000));
    main();
}



setInterval( async() => {
    
    main();
}, 2000)

