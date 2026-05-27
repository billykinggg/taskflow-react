export default function FilterBar({ filter, onFilter, activeCount, searchQuery }) {
  const tabs = [
    { id: 'all',       label: 'All' },
    { id: 'active',    label: 'Active' },
    { id: 'completed', label: 'Done' },
  ];

  return (
    <div className="px-6 pb-3 flex items-center gap-1">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onFilter(tab.id)}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            filter === tab.id
              ? 'bg-purple text-white shadow-sm'
              : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          {tab.label}
        </button>
      ))}

      <div className="ml-auto flex items-center gap-1.5">
        {searchQuery && (
          <span className="text-xs bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-400 px-2 py-0.5 rounded-full">
            search
          </span>
        )}
        <span className="text-xs bg-purple/10 text-purple px-2 py-0.5 rounded-full font-medium">
          {activeCount} left
        </span>
      </div>
    </div>
  );
}
