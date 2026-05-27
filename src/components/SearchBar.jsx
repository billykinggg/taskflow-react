import { useRef } from 'react';

export default function SearchBar({ query, onChange }) {
  const inputRef = useRef(null);

  function clear() {
    onChange('');
    inputRef.current?.focus();
  }

  return (
    <div className="px-6 pb-3">
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
        <input
          ref={inputRef}
          value={query}
          onChange={e => onChange(e.target.value)}
          onKeyDown={e => e.key === 'Escape' && clear()}
          placeholder="Search tasks…"
          className="w-full pl-9 pr-8 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:border-purple dark:focus:border-purple focus:ring-2 focus:ring-purple/20 transition-all text-sm"
        />
        {query && (
          <button
            onClick={clear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-sm"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
