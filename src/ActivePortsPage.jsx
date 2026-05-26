import PortToggle from './components/PortToggle'

export default function ActivePortsPage({
  ports,
  toggleMode,
  onToggleMode,
  onTogglePort,
  settings,
}) {
  const getVisiblePorts = () => {
    return ports.slice(0, settings.maxPorts)
  }

  return (
    <section className="flex justify-center items-center h-auto md:h-[550px] p-4 md:p-0">
      <div className="flex justify-center items-center w-full px-0 md:px-8">
        {/* Port Control */}
        <div className="bg-white p-6 border rounded-lg w-full md:w-96">
          <h2 className="text-2xl md:text-4xl font-bold mb-6">Active Ports</h2>
          <PortToggle
            ports={getVisiblePorts()}
            onToggleMode={onToggleMode}
            onTogglePort={onTogglePort}
            toggleMode={toggleMode}
          />
        </div>
      </div>
    </section>
  )
}
