export default function Header({ isDark, onToggleTheme, tasks }) {
  const total = tasks.length;
  const done  = tasks.filter(t => t.completed).length;
  const pct   = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="px-6 pt-6 pb-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white tracking-tight">
            Task<span className="text-purple">Flow</span>
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
            {total === 0 ? 'No tasks yet' : `${done} of ${total} completed`}
          </p>
        </div>

        <button
          onClick={onToggleTheme}
          className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-700 hover:bg-purple/20 dark:hover:bg-purple/30 transition-colors text-lg"
          title="Toggle dark mode"
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>

      {total > 0 && (
        <div className="h-1.5 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
          <div
            className="h-full rounded-full bg-purple transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      )}
    </div>
  );
}
