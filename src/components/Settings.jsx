import { useState } from 'react';

function Settings({ settings, onSaveSettings, onLogEvent }) {
  const [maxPorts, setMaxPorts] = useState('');
  const [maxDevices, setMaxDevices] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const portsNum = maxPorts ? parseInt(maxPorts) : settings.maxPorts;
    const devicesNum = maxDevices ? parseInt(maxDevices) : settings.maxDevices;

    if (portsNum < 1 || portsNum > 6 || devicesNum < 1) {
      setMessage('Invalid settings values');
      return;
    }

    onSaveSettings({ maxPorts: portsNum, maxDevices: devicesNum });
    setMessage('Settings applied');
    onLogEvent('System settings updated');
    setMaxPorts('');
    setMaxDevices('');

    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="bg-white border p-5">
      <h2 className="font-bold mb-4">Settings</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Visible ports (1-6)
          </label>
          <input
            type="number"
            min="1"
            max="6"
            value={maxPorts}
            onChange={(e) => setMaxPorts(e.target.value)}
            placeholder="Current: 6"
            className="border p-2 w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Maximum remembered devices
          </label>
          <input
            type="number"
            min="1"
            value={maxDevices}
            onChange={(e) => setMaxDevices(e.target.value)}
            placeholder="Current: 10"
            className="border p-2 w-full"
          />
        </div>
        <button type="submit" className="bg-cyan-500 text-white px-4 py-2 w-full">
          Save
        </button>
      </form>
      {message && (
        <p className={`mt-3 ${message.includes('Invalid') ? 'text-red-600' : 'text-green-600'}`}>
          {message}
        </p>
      )}
    </div>
  );
}

export default Settings;
