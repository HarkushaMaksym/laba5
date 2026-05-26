import SensorCard from './components/SensorCard'

export default function TrafficPage({
  ports,
  trafficData,
  settings,
}) {
  const getVisiblePorts = () => {
    return ports.slice(0, settings.maxPorts)
  }

  return (
    <section className="flex justify-center items-center h-auto md:h-[550px] p-4 md:p-0">
      <div className="flex justify-center items-center w-full px-0 md:px-8">
        {/* Traffic Display */}
        <div className="bg-white p-6 border rounded-lg w-full">
          <h2 className="text-2xl md:text-4xl font-bold mb-6">Port Traffic</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {getVisiblePorts().map((port) => {
              const portKey = port.id.replace('-', '')
              const value = trafficData[portKey] || 0
              return (
                <SensorCard
                  key={port.id}
                  portNumber={port.id.replace('port-', '')}
                  value={value}
                  isActive={port.active}
                />
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
