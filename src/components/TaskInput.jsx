import { useState, useRef } from 'react';
import { CAT_COLORS } from '../utils';

export default function TaskInput({ categories, onAdd }) {
  const [text, setText]             = useState('');
  const [selectedCatId, setSelectedCatId] = useState(null);
  const [shake, setShake]           = useState(false);
  const inputRef                    = useRef(null);

  function submit() {
    const ok = onAdd(text, selectedCatId);
    if (ok) {
      setText('');
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      inputRef.current?.focus();
    }
  }

  function onKey(e) {
    if (e.key === 'Enter') submit();
  }

  return (
    <div className="px-6 pb-4 space-y-3">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={onKey}
          placeholder="Add a new task…"
          className={`flex-1 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:border-purple dark:focus:border-purple focus:ring-2 focus:ring-purple/20 transition-all text-sm ${shake ? 'animate-shake' : ''}`}
        />
        <button
          onClick={submit}
          className="px-5 py-2.5 rounded-xl bg-purple hover:bg-purple-dark text-white font-semibold text-sm transition-colors shadow-sm shadow-purple/30"
        >
          Add
        </button>
      </div>

      {categories.length > 0 && (
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className="text-xs text-gray-400 dark:text-gray-500 mr-1">Category:</span>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCatId(id => id === cat.id ? null : cat.id)}
              className="px-2.5 py-1 rounded-full text-xs font-medium transition-all border-2"
              style={{
                borderColor: cat.color,
                backgroundColor: selectedCatId === cat.id ? cat.color : 'transparent',
                color: selectedCatId === cat.id ? '#fff' : cat.color,
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
