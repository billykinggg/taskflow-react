import { useState } from 'react';
import { CAT_COLORS } from '../utils';

export default function CategoryPanel({ categories, onAdd, onDelete }) {
  const [open, setOpen]       = useState(false);
  const [name, setName]       = useState('');
  const [color, setColor]     = useState(CAT_COLORS[0]);
  const [error, setError]     = useState('');

  function submit(e) {
    e.preventDefault();
    const ok = onAdd(name, color);
    if (ok) {
      setName('');
      setError('');
    } else {
      setError(name.trim() ? 'Category already exists' : 'Enter a name');
    }
  }

  return (
    <div className="border-t border-gray-100 dark:border-gray-700/50">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full px-6 py-3 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
      >
        <span className="font-medium">Categories</span>
        <span className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>▾</span>
      </button>

      {open && (
        <div className="px-6 pb-5 space-y-4 animate-fade-in">
          {/* Add form */}
          <form onSubmit={submit} className="flex gap-2 items-center">
            <input
              value={name}
              onChange={e => { setName(e.target.value); setError(''); }}
              placeholder="New category…"
              className="flex-1 px-3 py-1.5 text-sm rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-gray-100 placeholder-gray-400 outline-none focus:border-purple transition-all"
            />
            <div className="flex gap-1">
              {CAT_COLORS.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className="w-5 h-5 rounded-full transition-transform hover:scale-110"
                  style={{
                    backgroundColor: c,
                    outline: color === c ? `2px solid ${c}` : 'none',
                    outlineOffset: '2px',
                  }}
                />
              ))}
            </div>
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-purple hover:bg-purple-dark text-white text-xs font-semibold transition-colors"
            >
              Add
            </button>
          </form>

          {error && <p className="text-xs text-red-500">{error}</p>}

          {/* Category list */}
          {categories.length === 0 ? (
            <p className="text-xs text-gray-400 dark:text-gray-500 text-center py-2">No categories yet</p>
          ) : (
            <ul className="space-y-1.5">
              {categories.map(cat => (
                <li
                  key={cat.id}
                  className="flex items-center gap-2 group"
                >
                  <span
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="flex-1 text-sm text-gray-700 dark:text-gray-300">{cat.name}</span>
                  <button
                    onClick={() => onDelete(cat.id)}
                    className="opacity-0 group-hover:opacity-100 text-xs text-gray-400 hover:text-red-500 transition-all"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
