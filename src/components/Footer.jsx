export default function Footer({ tasks, onClearCompleted }) {
  const count = tasks.filter(t => t.completed).length;
  if (count === 0) return null;

  return (
    <div className="px-6 py-3 border-t border-gray-100 dark:border-gray-700/50 flex items-center justify-between">
      <span className="text-xs text-gray-400 dark:text-gray-500">
        {count} task{count !== 1 ? 's' : ''} completed
      </span>
      <button
        onClick={onClearCompleted}
        className="text-xs text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
      >
        Clear completed
      </button>
    </div>
  );
}
