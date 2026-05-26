function SensorCard({ portNumber, value, isActive }) {
  const bgColor = isActive ? 'bg-green-500' : 'bg-red-500';
  const trafficColor = value > 70 ? 'bg-red-500' : value > 40 ? 'bg-yellow-500' : 'bg-green-500';

  return (
    <div className="bg-white p-4 border rounded">
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold">Port {portNumber}</span>
        <div className={`w-4 h-4 rounded ${bgColor}`}></div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Traffic:</span>
        <div className="flex-1 bg-gray-200 rounded h-6 overflow-hidden">
          <div
            className={`h-full ${trafficColor} transition-all duration-300 flex items-center justify-center text-xs font-bold text-white`}
            style={{ width: `${value}%` }}
          >
            {value}%
          </div>
        </div>
      </div>
    </div>
  );
}

export default SensorCard;
