import { useState } from 'react'

function MacTable({ devices, maxDevices, onAddDevice, onClearDevices }) {
  const visibleDevices = devices.slice(0, maxDevices)

  return (
    <div className="bg-white p-4 border rounded">
      <h2 className="font-bold mb-4">MAC Table</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 py-2 text-left">№</th>
              <th className="border px-2 py-2 text-left">MAC Address</th>
              <th className="border px-2 py-2 text-left">Device Name</th>
            </tr>
          </thead>
          <tbody>
            {visibleDevices.map((device, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="border px-2 py-1">{index + 1}</td>
                <td className="border px-2 py-1">{device.mac}</td>
                <td className="border px-2 py-1">{device.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex gap-2 mt-4">
        <button
          onClick={onAddDevice}
          className="flex-1 bg-cyan-500 text-white px-4 py-2 text-xs hover:bg-cyan-400 transition"
        >
          Add Device
        </button>
        <button
          onClick={onClearDevices}
          className="flex-1 bg-red-500 text-white px-4 py-2 text-xs hover:bg-red-400 transition"
        >
          Clear Devices
        </button>
      </div>
    </div>
  )
}

export default MacTable
