import Settings from './components/Settings'
import SystemLogs from './components/SystemLogs'

export default function HomePage({ settings, onSaveSettings, onLogEvent, logs, onClearLogs }) {
  return (
    <section className="flex justify-center items-center h-auto md:h-[550px] p-4 md:p-0">
      <div className="flex flex-col md:flex-row gap-8 w-full px-0 md:px-8">
        {/* Left: Welcome text */}
        <div className="flex-1 text-left space-y-6">
          <h2 className="text-2xl md:text-4xl font-bold">Welcome to the HOMEPAGE!</h2>
          <p className="text-xl md:text-2xl font-bold leading-tight">
            Choose how to proceed by pressing the buttons on the left.
          </p>
          <p className="text-xl md:text-2xl font-bold leading-tight">
            You will then be redirected to a page with the network details you request.
          </p>
        </div>

        {/* Right: Settings and Logs */}
        <div className="flex flex-col gap-4 w-full md:w-96">
          <Settings
            settings={settings}
            onSaveSettings={onSaveSettings}
            onLogEvent={onLogEvent}
          />
          <SystemLogs logs={logs} onClearLogs={onClearLogs} />
        </div>
      </div>
    </section>
  )
}
