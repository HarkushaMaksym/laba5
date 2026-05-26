import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
  console.log(`[API] ${req.method} ${req.originalUrl}`)
  next()
})

const state = {
  settings: {
    maxPorts: 6,
    maxDevices: 10,
  },
  ports: [
    { id: 'port-1', label: 'Port 1', active: true },
    { id: 'port-2', label: 'Port 2', active: true },
    { id: 'port-3', label: 'Port 3', active: true },
    { id: 'port-4', label: 'Port 4', active: true },
    { id: 'port-5', label: 'Port 5', active: true },
    { id: 'port-6', label: 'Port 6', active: true },
  ],
  trafficData: {
    port1: 0,
    port2: 0,
    port3: 0,
    port4: 0,
    port5: 0,
    port6: 0,
  },
  logs: ['System initialized'],
}

const updateTrafficData = () => {
  const trafficData = {}

  state.ports.forEach((port) => {
    const portKey = port.id.replace('-', '')
    trafficData[portKey] = port.active ? Math.floor(Math.random() * 100) : 0
  })

  state.trafficData = trafficData
  const timestamp = new Date().toLocaleTimeString()
  state.logs.unshift(`${timestamp} — Sensor values refreshed`)
  if (state.logs.length > 50) {
    state.logs.pop()
  }
}

updateTrafficData()
setInterval(updateTrafficData, 5000)

app.get('/api/status', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    settings: state.settings,
    ports: state.ports,
    trafficData: state.trafficData,
    logs: state.logs,
  })
})

app.post('/api/settings', (req, res) => {
  const { maxPorts, maxDevices } = req.body

  if (
    typeof maxPorts !== 'number' ||
    typeof maxDevices !== 'number' ||
    maxPorts < 1 ||
    maxPorts > 6 ||
    maxDevices < 1
  ) {
    return res.status(400).json({ error: 'Invalid settings values' })
  }

  state.settings = { maxPorts, maxDevices }
  const timestamp = new Date().toLocaleTimeString()
  state.logs.unshift(`${timestamp} — Settings updated`)
  if (state.logs.length > 50) {
    state.logs.pop()
  }

  res.json({ status: 'ok', settings: state.settings })
})

app.post('/api/ports', (req, res) => {
  const { ports } = req.body

  if (!Array.isArray(ports)) {
    return res.status(400).json({ error: 'Invalid ports data' })
  }

  state.ports = ports
  const timestamp = new Date().toLocaleTimeString()
  state.logs.unshift(`${timestamp} — Port states updated`)
  if (state.logs.length > 50) {
    state.logs.pop()
  }

  res.json({ status: 'ok', ports: state.ports })
})

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`)
})
