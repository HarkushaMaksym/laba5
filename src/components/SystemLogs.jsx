function SystemLogs({ logs, onClearLogs }) {
  return (
    <div className="bg-white p-4 border">
      <h2 className="font-bold mb-4">System logs</h2>
      <ul className="text-xs space-y-2 max-h-40 overflow-y-auto">
        {logs.length === 0 ? (
          <li className="text-gray-500">System initialized</li>
        ) : (
          logs.map((log, index) => (
            <li key={index} className="text-gray-700">
              {log}
            </li>
          ))
        )}
      </ul>
      <button
        onClick={onClearLogs}
        className="mt-3 bg-red-500 text-white px-4 py-2 text-xs hover:bg-red-400 transition w-full"
      >
        Clear logs
      </button>
    </div>
  );
}

export default SystemLogs;
