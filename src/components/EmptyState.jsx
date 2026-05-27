export default function EmptyState({ filter, searchQuery, activeCatId, categories }) {
  let icon, title, sub;

  if (searchQuery) {
    icon = '🔍'; title = 'No matches'; sub = `No tasks match "${searchQuery}"`;
  } else if (activeCatId) {
    const cat = categories.find(c => c.id === activeCatId);
    icon = '🏷️'; title = 'No tasks here'; sub = `No tasks in "${cat?.name ?? 'this category'}"`;
  } else if (filter === 'active') {
    icon = '🎉'; title = 'All done!'; sub = 'No active tasks remaining';
  } else if (filter === 'completed') {
    icon = '📋'; title = 'Nothing completed'; sub = 'Complete some tasks to see them here';
  } else {
    icon = '✨'; title = 'Start fresh'; sub = 'Add your first task above';
  }

  return (
    <div className="py-12 text-center animate-fade-in">
      <div className="text-4xl mb-3">{icon}</div>
      <p className="font-semibold text-gray-600 dark:text-gray-300">{title}</p>
      <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">{sub}</p>
    </div>
  );
}
