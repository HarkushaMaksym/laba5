function BackSidebar({ onGoBack }) {
  return (
    <aside className="w-full md:w-32 bg-indigo-900 flex flex-row md:flex-col items-center md:items-center pt-0 md:pt-36 gap-2 md:gap-6 p-2 md:p-0 overflow-x-auto md:overflow-x-visible">
      <button
        onClick={onGoBack}
        className="bg-cyan-400 text-black text-xs px-3 py-3 w-auto md:w-20 text-center transition duration-300 whitespace-nowrap hover:bg-cyan-300"
      >
        Go back
      </button>
    </aside>
  );
}

export default BackSidebar;
