
import { useState, useEffect } from 'react'
import './App.css'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
Bar,
Cell,
} from 'recharts'
function App() {
  const [trades, setTrades] = useState(() => {
  try {
    const savedTrades = localStorage.getItem('tradelog-trades')
    const parsedTrades = savedTrades ? JSON.parse(savedTrades) : []
    return Array.isArray(parsedTrades) ? parsedTrades : []
  } catch {
    return []
  }
})
useEffect(() => {
  localStorage.setItem(
    'tradelog-trades',
    JSON.stringify(trades)
  )
}, [trades])
  const [asset, setAsset] = useState('XAUUSD')
  const [direction, setDirection] = useState('BUY')
  const [lots, setLots] = useState('0.05')
  const [profit, setProfit] = useState('')
  const [editingId, setEditingId] = useState(null)

  const netProfit = trades.reduce(
    (total, trade) => total + trade.profit, 0
  )

  const winningTrades = trades.filter(
    trade => trade.profit > 0
  ).length

  const winRate = trades.length > 0
    ? (winningTrades / trades.length) * 100
    : 0

  const initialBalance = 1000
  const balance = initialBalance + netProfit
    const grossProfit = trades
    .filter(trade => trade.profit > 0)
    .reduce((total, trade) => total + trade.profit, 0)

  const grossLoss = Math.abs(
    trades
      .filter(trade => trade.profit < 0)
      .reduce((total, trade) => total + trade.profit, 0)
  )

  const profitFactor = grossLoss > 0
    ? (grossProfit / grossLoss).toFixed(2)
    : grossProfit > 0
      ? '∞'
      : '0.00'
const equityData = [
  { trade: 'Start', balance: initialBalance },
  ...trades.map((trade, index) => ({
    trade: `#${index + 1}`,
    balance: initialBalance + trades
      .slice(0, index + 1)
      .reduce((total, item) => total + item.profit, 0)
  }))
]
let peakBalance = initialBalance
let maxDrawdown = 0

equityData.forEach(point => {
  if (point.balance > peakBalance) {
    peakBalance = point.balance
  }

  if (peakBalance > 0) {
    const drawdown =
      ((peakBalance - point.balance) / peakBalance) * 100

    if (drawdown > maxDrawdown) {
      maxDrawdown = drawdown
    }
  }
})
const dailyPnL = Object.entries(
  trades.reduce((acc, trade) => {
    acc[trade.date] =
      (acc[trade.date] || 0) + trade.profit

    return acc
  }, {})
)
  .map(([date, profit]) => ({
    date,
    profit
  }))
  .sort((a, b) => a.date.localeCompare(b.date))
  function exportCSV() {
  const headers = ['Date', 'Asset', 'Direction', 'Lots', 'Net Profit USD']

  const rows = trades.map(trade => [
    trade.date,
    trade.asset,
    trade.direction,
    trade.lots,
    trade.profit
  ])

  const csvContent = [headers, ...rows]
    .map(row => row.join(';'))
    .join('\r\n')

  const blob = new Blob([csvContent], {
    type: 'text/csv;charset=utf-8;'
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = 'TradeLog_Trading_Journal.csv'

  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  URL.revokeObjectURL(url)
}
 function addTrade(event) {
  event.preventDefault()

  const decimalPattern = /^-?\d+(\.\d{1,2})?$/

const lotValue = Number(lots)
const profitValue = Number(profit)

if (!asset.trim()) {
  alert('Please select a valid asset.')
  return
}

if (
  !decimalPattern.test(lots) ||
  !Number.isFinite(lotValue) ||
  lotValue < 0.01 ||
  lotValue > 1000
) {
  alert('Lot size must be between 0.01 and 1,000, with a maximum of two decimal places.')
  return
}

if (
  !decimalPattern.test(profit) ||
  !Number.isFinite(profitValue) ||
  profitValue < -10000000 ||
  profitValue > 10000000
) {
  alert('Profit/Loss must be between -10,000,000 and 10,000,000 USD, with a maximum of two decimal places. Scientific notation is not allowed.')
  return
}

  const tradeData = {
    asset: asset.trim().toUpperCase(),
    direction,
    lots: Number(lots),
    profit: Number(profit)
  }

  if (editingId !== null) {
    setTrades(previousTrades =>
      previousTrades.map(trade =>
        trade.id === editingId
          ? { ...trade, ...tradeData }
          : trade
      )
    )

    setEditingId(null)
  } else {
    const newTrade = {
      id: crypto.randomUUID(),
      date: new Date().toLocaleDateString('en-CA'),
      ...tradeData
    }

    setTrades(previousTrades => [
      ...previousTrades,
      newTrade
    ])
  }

  setProfit('')
}
  function editTrade(trade) {
  setEditingId(trade.id)
  setAsset(trade.asset)
  setDirection(trade.direction)
  setLots(String(trade.lots))
  setProfit(String(trade.profit))
}
    function deleteTrade(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this trade?'
    )

    if (!confirmed) return

    setTrades(previousTrades =>
      previousTrades.filter(trade => trade.id !== id)
    )
  }

  return (
    <main className="dashboard">
      <header className="header">
        <div>
          <h1>TradeLog<span>.</span></h1>
          <p>Track. Analyze. Improve.</p>
        </div>
        <span className="version">V1.0</span>
      </header>

      <section className="welcome">
        <h2>Performance Overview</h2>
        <p>Monitor your trading performance.</p>
      </section>

      <section className="metrics">
        <article className="metric-card">
          <p>Account Balance (Demo)</p>
          <h2>${balance.toFixed(2)}</h2>
        </article>

        <article className="metric-card">
          <p>Net Profit</p>
          <h2 className={netProfit >= 0 ? 'positive' : 'negative'}>
            ${netProfit.toFixed(2)}
          </h2>
        </article>

        <article className="metric-card">
          <p>Win Rate</p>
          <h2>{winRate.toFixed(1)}%</h2>
        </article>
<article className="metric-card">
  <p>Max Drawdown</p>
  <h2 className={maxDrawdown > 0 ? 'negative' : ''}>
    {maxDrawdown.toFixed(2)}%
  </h2>
</article>
        <article className="metric-card">
          <p>Total Trades</p>
          <h2>{trades.length}</h2>
        </article>
        <article className="metric-card">
  <p>Profit Factor</p>
  <h2>{profitFactor}</h2>
</article>
      </section>
<section className="journal">
  <h2>Equity Curve</h2>
  <p>Track your account growth over time.</p>

  <div style={{ width: '100%', height: 300, marginTop: 24 }}>
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={equityData}>
        <defs>
          <linearGradient id="equityGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#d4af37" stopOpacity={0.35} />
            <stop offset="95%" stopColor="#d4af37" stopOpacity={0} />
          </linearGradient>
        </defs>

        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#263244"
          vertical={false}
        />

        <XAxis dataKey="trade" stroke="#94a3b8" />

        <YAxis
          stroke="#94a3b8"
          domain={['auto', 'auto']}
          tickFormatter={value => `$${value}`}
        />

        <Tooltip
          contentStyle={{
            backgroundColor: '#151f2e',
            border: '1px solid #334155',
            borderRadius: '8px'
          }}
          labelStyle={{ color: '#94a3b8' }}
          formatter={value => [
            `$${Number(value).toFixed(2)}`,
            'Balance'
          ]}
        />

        <Area
          type="monotone"
          dataKey="balance"
          stroke="#d4af37"
          strokeWidth={3}
          fill="url(#equityGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
</section>
<section className="journal">
  <h2>Daily P&L</h2>
  <p>Track your daily trading performance.</p>

  <div style={{ width: '100%', height: 300, marginTop: 24 }}>
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={dailyPnL}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#263244"
          vertical={false}
        />

        <XAxis
          dataKey="date"
          stroke="#94a3b8"
        />

        <YAxis
          stroke="#94a3b8"
          tickFormatter={value => `$${value}`}
        />

        <Tooltip
  cursor={{ fill: 'rgba(212, 175, 55, 0.06)' }}
  contentStyle={{
    backgroundColor: '#151f2e',
    border: '1px solid #263244',
    borderRadius: '8px'
  }}
  labelStyle={{ color: '#94a3b8' }}
  itemStyle={{ color: '#f8fafc' }}
  formatter={value => [
    `$${Number(value).toFixed(2)}`,
    'Net Profit'
  ]}
/>


        <Bar
          dataKey="profit"
          radius={[4, 4, 0, 0]}
          maxBarSize={80}
        >
          {dailyPnL.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={
                entry.profit >= 0
                  ? '#4ade80'
                  : '#f87171'
              }
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  </div>
</section>
      <section className="journal">
        <h2>New Trade</h2>

        <form className="trade-form" onSubmit={addTrade}>
          <label>
            Asset
            <select
              value={asset}
              onChange={e => setAsset(e.target.value)}
            >
              <option value="XAUUSD">XAUUSD - Gold</option>
              <option value="EURUSD">EURUSD</option>
              <option value="GBPUSD">GBPUSD</option>
              <option value="BTCUSD">BTCUSD</option>
            </select>
          </label>

          <label>
            Direction
            <select
              value={direction}
              onChange={e => setDirection(e.target.value)}
            >
              <option value="BUY">BUY</option>
              <option value="SELL">SELL</option>
            </select>
          </label>

          <label>
            Lot Size
            <input
  type="number"
  min="0.01"
  max="1000"
  step="0.01"
  value={lots}
  onChange={e => setLots(e.target.value)}
  required
/>
          </label>

          <label>
            Net Profit / Loss (USD)
            <input
  type="number"
  min="-10000000"
  max="10000000"
  step="0.01"
  placeholder="50 or -25"
  value={profit}
  onChange={e => setProfit(e.target.value)}
  required
/>
          </label>

          <button type="submit" className="save-button">
            + Save Trade
          </button>
        </form>
      </section>

      <section className="journal">
        <div className="journal-header">
  <h2>Trading Journal</h2>

  <button
    type="button"
    className="export-button"
    onClick={exportCSV}
  >
    ↓ Export CSV
  </button>
</div>

        {trades.length === 0 ? (
          <p>No trades registered yet.</p>
        ) : (
          <div className="table-container">
            <table className="trade-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Asset</th>
                  <th>Direction</th>
                  <th>Lots</th>
                  <th>Result</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {trades.map(trade => (
                  <tr key={trade.id}>
                    <td>{trade.date}</td>
                    <td>{trade.asset}</td>
                    <td>{trade.direction}</td>
                    <td>{trade.lots.toFixed(2)}</td>
                    <td className={
                      trade.profit >= 0
                        ? 'positive'
                        : 'negative'
                    }>
                      ${trade.profit.toFixed(2)}
                    </td>
                    <td>
  <button
    type="button"
    className="edit-button"
    onClick={() => editTrade(trade)}
  >
    Edit
  </button>

  <button
    type="button"
    className="delete-button"
    onClick={() => deleteTrade(trade.id)}
  >
    Delete
  </button>
</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  )
}

export default App
