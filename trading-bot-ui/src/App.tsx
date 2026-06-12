import { useState, useEffect } from 'react'

export default function App() {
  const [prices, setPrices] = useState<any>(null)
  const [isTrading, setIsTrading] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())
  const [message, setMessage] = useState<string>('')

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await fetch('http://localhost:3001/api/prices')
        const data = await res.json()
        setPrices(data)
        setLastUpdate(new Date())
        setMessage('')
      } catch (error) {
        setMessage('⚠️ Failed to fetch prices')
      }
    }
    
    fetchPrices()
    setInterval(fetchPrices, 3000)
  }, [])

  const startTrading = async () => {
    setIsTrading(true)
    setMessage('')
    
    try {
      const res = await fetch('http://localhost:3001/api/start', { method: 'POST' })
      const data = await res.json()
      
      if (data.success) {
        setMessage('✅ Order placed successfully!')
      } else {
        setMessage('❌ Failed to place order')
      }
    } catch (error) {
      setMessage('❌ Error: ' + error.message)
    }
  }

  const cancelOrders = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/cancel', { method: 'POST' })
      const data = await res.json()
      
      if (data.success) {
        setMessage('✅ Orders cancelled!')
        setIsTrading(false)
      }
    } catch (error) {
      setMessage('❌ Error: ' + error.message)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '50px 20px',
      fontFamily: 'Segoe UI, Arial, sans-serif'
    }}>
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '24px',
        padding: '50px',
        boxShadow: '0 25px 80px rgba(0,0,0,0.35)'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: '#1a1a1a',
          fontSize: '42px',
          marginBottom: '10px',
          fontWeight: '800',
          letterSpacing: '-1px'
        }}>
          🚀 Trading Bot Dashboard
        </h1>
        
        <p style={{
          textAlign: 'center',
          color: '#666',
          marginBottom: '40px',
          fontSize: '15px'
        }}>
          🕐 Last updated: {lastUpdate.toLocaleTimeString()}
        </p>

        <div style={{
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          borderRadius: '18px',
          padding: '40px',
          marginBottom: '35px'
        }}>
          <h2 style={{
            color: '#333',
            fontSize: '28px',
            marginBottom: '30px',
            fontWeight: '700',
            textAlign: 'center'
          }}>
            📊 Live Market Prices
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '25px'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '14px',
              padding: '25px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '16px', color: '#666', marginBottom: '15px', fontWeight: '600' }}>🪙 SOL/INR</div>
              <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#10b981', marginBottom: '8px' }}>{prices?.solInr.highestBid || '...'}</div>
              <div style={{ fontSize: '13px', color: '#888' }}>Bid</div>
              <div style={{ fontSize: '22px', fontWeight: '600', color: '#ef4444', marginTop: '12px' }}>{prices?.solInr.lowestAsk || '...'}</div>
              <div style={{ fontSize: '13px', color: '#888' }}>Ask</div>
            </div>

            <div style={{
              background: 'white',
              borderRadius: '14px',
              padding: '25px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '16px', color: '#666', marginBottom: '15px', fontWeight: '600' }}>💵 USDT/INR</div>
              <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#10b981', marginBottom: '8px' }}>{prices?.usdtInr.highestBid || '...'}</div>
              <div style={{ fontSize: '13px', color: '#888' }}>Bid</div>
              <div style={{ fontSize: '22px', fontWeight: '600', color: '#ef4444', marginTop: '12px' }}>{prices?.usdtInr.lowestAsk || '...'}</div>
              <div style={{ fontSize: '13px', color: '#888' }}>Ask</div>
            </div>

            <div style={{
              background: 'white',
              borderRadius: '14px',
              padding: '25px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '16px', color: '#666', marginBottom: '15px', fontWeight: '600' }}>📈 SOL/USDT</div>
              <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#10b981', marginBottom: '8px' }}>{prices?.solUsdt.highestBid || '...'}</div>
              <div style={{ fontSize: '13px', color: '#888' }}>Bid</div>
              <div style={{ fontSize: '22px', fontWeight: '600', color: '#ef4444', marginTop: '12px' }}>{prices?.solUsdt.lowestAsk || '...'}</div>
              <div style={{ fontSize: '13px', color: '#888' }}>Ask</div>
            </div>
          </div>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '18px',
          padding: '40px',
          textAlign: 'center'
        }}>
          <h2 style={{ color: 'white', fontSize: '28px', marginBottom: '30px', fontWeight: '700' }}>⚙️ Trading Controls</h2>
          
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <button
              onClick={startTrading}
              disabled={isTrading}
              style={{
                padding: '18px 50px',
                fontSize: '18px',
                fontWeight: '700',
                border: 'none',
                borderRadius: '12px',
                background: isTrading ? '#10b981' : '#ff5722',
                color: 'white',
                cursor: isTrading ? 'not-allowed' : 'pointer',
                boxShadow: '0 4px 16px rgba(0,0,0,0.2)'
              }}
            >
              {isTrading ? '✅ Trading Active' : '🔥 Start Trading'}
            </button>
            
            <button
              onClick={cancelOrders}
              disabled={!isTrading}
              style={{
                padding: '18px 50px',
                fontSize: '18px',
                fontWeight: '700',
                border: 'none',
                borderRadius: '12px',
                background: !isTrading ? '#9ca3af' : '#2196f3',
                color: 'white',
                cursor: !isTrading ? 'not-allowed' : 'pointer',
                boxShadow: '0 4px 16px rgba(0,0,0,0.2)'
              }}
            >
              🚫 Cancel Orders
            </button>
          </div>

          {isTrading && (
            <div style={{ marginTop: '25px', padding: '18px', background: '#10b981', color: 'white', borderRadius: '12px', textAlign: 'center', fontWeight: '600', fontSize: '16px' }}>
              🟢 Trading is active
            </div>
          )}

          {message && (
            <div style={{ marginTop: '20px', padding: '18px', background: message.includes('✅') ? '#d1fae5' : '#fee2e2', color: message.includes('✅') ? '#065f46' : '#991b1b', borderRadius: '12px', textAlign: 'center', fontWeight: '600', fontSize: '16px' }}>
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}