function HighlightedText({ text, query }) {
  if (!query) return <span>{text}</span>;
  const q   = query.toLowerCase();
  const idx = text.toLowerCase().indexOf(q);
  if (idx === -1) return <span>{text}</span>;
  return (
    <span>
      {text.slice(0, idx)}
      <mark className="bg-yellow-200 dark:bg-yellow-700/60 text-inherit rounded px-0.5">
        {text.slice(idx, idx + q.length)}
      </mark>
      {text.slice(idx + q.length)}
    </span>
  );
}

export default function TaskItem({
  task, categories, searchQuery,
  onToggle, onDelete,
  onDragStart, onDragEnd, onDragOver, onDragLeave, onDrop,
  isDragging, dropPos,
}) {
  const cat = categories.find(c => c.id === task.categoryId);

  const dropShadow =
    dropPos === 'above' ? 'shadow-[inset_0_3px_0_0_#a29bfe]' :
    dropPos === 'below' ? 'shadow-[inset_0_-3px_0_0_#a29bfe]' : '';

  return (
    <li
      className={`group flex items-center gap-3 px-4 py-3 rounded-xl border border-transparent hover:border-gray-100 dark:hover:border-gray-700 transition-all animate-task-in ${dropShadow} ${isDragging ? 'opacity-40' : ''}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      data-id={task.id}
    >
      {/* Drag handle */}
      <span
        draggable
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        className="cursor-grab active:cursor-grabbing text-gray-300 dark:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity select-none text-xs leading-none flex flex-col gap-0.5"
        title="Drag to reorder"
      >
        {'⠿'}
      </span>

      {/* Checkbox */}
      <button
        onClick={() => onToggle(task.id)}
        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
          task.completed
            ? 'border-purple bg-purple text-white'
            : 'border-gray-300 dark:border-gray-500 hover:border-purple'
        }`}
      >
        {task.completed && (
          <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      {/* Text + category badge */}
      <span className={`flex-1 text-sm min-w-0 ${task.completed ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-700 dark:text-gray-200'}`}>
        <HighlightedText text={task.text} query={searchQuery} />
        {cat && (
          <span
            className="ml-2 text-xs px-1.5 py-0.5 rounded-full font-medium"
            style={{ backgroundColor: cat.color + '22', color: cat.color }}
          >
            {cat.name}
          </span>
        )}
      </span>

      {/* Delete */}
      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 w-6 h-6 rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-all text-xs flex-shrink-0"
        title="Delete task"
      >
        ✕
      </button>
    </li>
  );
}
