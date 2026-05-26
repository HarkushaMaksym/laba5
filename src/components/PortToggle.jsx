function PortToggle({ ports, onToggleMode, onTogglePort, toggleMode }) {
  return (
    <div className="bg-white p-4 border rounded">
      <h2 className="font-bold mb-4">Port Control</h2>
      <button
        onClick={onToggleMode}
        className={`w-full px-4 py-2 mb-4 text-white transition ${
          toggleMode ? 'bg-green-500 hover:bg-green-400' : 'bg-cyan-500 hover:bg-cyan-400'
        }`}
      >
        Toggle mode: {toggleMode ? 'ON' : 'OFF'}
      </button>
      <div className="grid grid-cols-3 gap-2">
        {ports.map((port) => (
          <button
            key={port.id}
            onClick={() => onTogglePort(port.id)}
            disabled={!toggleMode}
            className={`px-3 py-2 text-white text-sm font-semibold transition ${
              port.active ? 'bg-green-500 hover:bg-green-400' : 'bg-red-500 hover:bg-red-400'
            } ${!toggleMode ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {port.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default PortToggle;
