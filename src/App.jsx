import { useState, useEffect, useRef } from 'react'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import BackSidebar from './components/BackSidebar'
import HomePage from './HomePage'
import ActivePortsPage from './ActivePortsPage'
import TrafficPage from './TrafficPage'
import MacTablePage from './MacTablePage'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [logs, setLogs] = useState(['System initialized'])

  const [trafficData, setTrafficData] = useState({
    port1: 0,
    port2: 0,
    port3: 0,
    port4: 0,
    port5: 0,
    port6: 0,
  })

  const [settings, setSettings] = useState({ maxPorts: 6, maxDevices: 10 })
  const [toggleMode, setToggleMode] = useState(false)

  const [ports, setPorts] = useState([
    { id: 'port-1', label: 'Port 1', active: true },
    { id: 'port-2', label: 'Port 2', active: true },
    { id: 'port-3', label: 'Port 3', active: true },
    { id: 'port-4', label: 'Port 4', active: true },
    { id: 'port-5', label: 'Port 5', active: true },
    { id: 'port-6', label: 'Port 6', active: true },
  ])

  const [portsSyncPending, setPortsSyncPending] = useState(false)

  const lastBackendPortsRef = useRef(null)
  const pendingPortsRef = useRef(null)
  const userModifiedPortsRef = useRef(new Set())
  const portLockRef = useRef(new Set())

  const [devices, setDevices] = useState([])
  const [deviceCounter, setDeviceCounter] = useState(0)

  const [isConnected, setIsConnected] = useState(true)
  const connectionRef = useRef(true)

  const addLog = (message) => {
    const currentTime = new Date().toLocaleTimeString()
    setLogs((prev) => [`${currentTime}   ${message}`, ...prev.slice(0, 49)])
  }

  const markConnectionLost = (msg) => {
    if (connectionRef.current) {
      addLog('Connection lost')
      if (msg) addLog(`Connection error: ${msg}`)
      connectionRef.current = false
      setIsConnected(false)
    }
  }

  const markConnectionRestored = () => {
    if (!connectionRef.current) {
      addLog('Connection restored')
      connectionRef.current = true
      setIsConnected(true)
    }
  }

  const loadStatus = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/status`)
      const data = await response.json()

      setTrafficData(data.trafficData || {})

      if (data.settings) setSettings(data.settings)
      if (Array.isArray(data.logs)) setLogs(data.logs)

      if (data.ports) {
        // DO NOT overwrite during active sync or pending local changes
        setPorts((prev) => {
          return data.ports.map((backendPort) => {
            if (userModifiedPortsRef.current.has(backendPort.id)) {
              const local = prev.find(p => p.id === backendPort.id)
              return local || backendPort
            }
            return backendPort
          })
        })
      }

      markConnectionRestored()
    } catch (err) {
      markConnectionLost(err.message)
    }
  }

  useEffect(() => {
    loadStatus()
    const interval = setInterval(loadStatus, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleToggleMode = () => {
    setToggleMode((v) => !v)
    addLog(`Toggle mode: ${!toggleMode ? 'ON' : 'OFF'}`)
  }

  const handleTogglePort = (portId) => {
    if (!toggleMode) return
    if (portLockRef.current.has(portId)) return

    portLockRef.current.add(portId)

    const prevState = ports

    const updatedPorts = ports.map((p) =>
      p.id === portId ? { ...p, active: !p.active } : p
    )

    setPorts(updatedPorts)

    userModifiedPortsRef.current.add(portId)

    pendingPortsRef.current = updatedPorts
    setPortsSyncPending(true)

    const newStatus = updatedPorts.find(p => p.id === portId).active
    addLog(`Port ${portId.replace('-', ' ')} ${newStatus ? 'enabled' : 'disabled'}`)

    sendPortStateToBackend(updatedPorts, prevState, portId)

    portLockRef.current.delete(portId)
  }

  const sendPortStateToBackend = async (portsToSend, prevState, portId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/ports`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ports: portsToSend }),
      })

      if (!response.ok) {
        throw new Error(await response.text())
      }

      lastBackendPortsRef.current = portsToSend

      userModifiedPortsRef.current.delete(portId)
      markConnectionRestored()
    } catch (err) {
      setPorts(prevState)

      userModifiedPortsRef.current.delete(portId)
      markConnectionLost(err.message)
      addLog(`Failed to sync port state: ${err.message}`)
    } finally {
      pendingPortsRef.current = null
      setPortsSyncPending(false)
    }
  }

  const handleSaveSettings = async (newSettings) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/settings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings),
      })

      if (!response.ok) throw new Error(await response.text())

      const data = await response.json()
      setSettings(data.settings || newSettings)

      addLog('Settings saved successfully')
      markConnectionRestored()
    } catch (err) {
      addLog(`Failed to save settings: ${err.message}`)
      markConnectionLost(err.message)
    }
  }

  const handleClearLogs = () => setLogs(['System initialized'])

  const handleAddDevice = () => {
    const id = deviceCounter + 1

    const device = {
      name: `Device-${id}`,
      mac: `AA:BB:CC:0${id}:FF`,
      createdOrder: id,
    }

    setDevices((prev) => {
      let next = [...prev, device]
      if (next.length > settings.maxDevices) next = next.slice(1)
      return next
    })

    setDeviceCounter(id)
    addLog(`Device-${id} connected`)
  }

  const handleClearDevices = () => {
    setDevices([])
    setDeviceCounter(0)
    addLog('Devices cleared')
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            settings={settings}
            onSaveSettings={handleSaveSettings}
            onLogEvent={addLog}
            logs={logs}
            onClearLogs={handleClearLogs}
          />
        )

      case 'ports':
        return (
          <ActivePortsPage
            ports={ports}
            toggleMode={toggleMode}
            onToggleMode={handleToggleMode}
            onTogglePort={handleTogglePort}
            settings={settings}
          />
        )

      case 'traffic':
        return (
          <TrafficPage
            ports={ports}
            trafficData={trafficData}
            settings={settings}
          />
        )

      case 'mac':
        return (
          <MacTablePage
            devices={devices}
            settings={settings}
            onAddDevice={handleAddDevice}
            onClearDevices={handleClearDevices}
          />
        )

      default:
        return null
    }
  }

  return (
    <div className="flex flex-col md:flex-row border-2 border-cyan-500 min-h-[650px]">
      {currentPage === 'home' ? (
        <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      ) : (
        <BackSidebar onGoBack={() => setCurrentPage('home')} />
      )}

      <main className="flex-1 bg-gray-300 w-full">
        <Header title={currentPage} />

        {!isConnected && (
          <div className="bg-red-600 text-white text-center py-2 font-bold">
            Connection Lost
          </div>
        )}

        {portsSyncPending && (
          <div className="bg-yellow-400 text-black text-center py-1">
            Syncing ports...
          </div>
        )}

        {renderPage()}
      </main>
    </div>
  )
}

export default App