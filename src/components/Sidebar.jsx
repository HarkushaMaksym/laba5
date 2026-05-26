import { useState } from 'react';

function Sidebar({ currentPage, onNavigate }) {
  const pages = [
    { id: 'ports', label: 'Active ports' },
    { id: 'mac', label: 'MAC table' },
    { id: 'traffic', label: 'Port traffic' },
  ];

  return (
    <aside className="w-full md:w-32 bg-indigo-900 flex flex-row md:flex-col items-center md:items-center pt-0 md:pt-36 gap-2 md:gap-6 p-2 md:p-0 overflow-x-auto md:overflow-x-visible">
      {pages.map((page) => (
        <button
          key={page.id}
          onClick={() => onNavigate(page.id)}
          className={`text-xs px-3 py-3 w-auto md:w-20 text-center transition duration-300 whitespace-nowrap ${
            currentPage === page.id
              ? 'bg-cyan-300 text-black'
              : 'bg-cyan-400 text-black hover:bg-cyan-300'
          }`}
        >
          {page.label}
        </button>
      ))}
    </aside>
  );
}

export default Sidebar;
