export default function CategoryBar({ categories, activeCatId, onSetActive }) {
  if (categories.length === 0) return null;

  return (
    <div className="px-6 pb-3 flex flex-wrap gap-1.5">
      {categories.map(cat => (
        <button
          key={cat.id}
          onClick={() => onSetActive(cat.id)}
          className="px-3 py-1 rounded-full text-xs font-medium transition-all border"
          style={{
            borderColor: cat.color,
            backgroundColor: activeCatId === cat.id ? cat.color : 'transparent',
            color: activeCatId === cat.id ? '#fff' : cat.color,
          }}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
