import MacTable from './components/MacTable'

export default function MacTablePage({
  devices,
  settings,
  onAddDevice,
  onClearDevices,
}) {
  return (
    <section className="flex justify-center items-center h-auto md:h-[550px] p-4 md:p-0">
      <div className="flex justify-center items-center w-full px-0 md:px-8">
        {/* MAC Table */}
        <div className="bg-white p-6 border rounded-lg w-full">
          <h2 className="text-2xl md:text-4xl font-bold mb-6">MAC Table</h2>
          <MacTable
            devices={devices}
            maxDevices={settings.maxDevices}
            onAddDevice={onAddDevice}
            onClearDevices={onClearDevices}
          />
        </div>
      </div>
    </section>
  )
}
