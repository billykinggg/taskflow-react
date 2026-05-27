import { useState } from 'react';
import { useTasks }      from './hooks/useTasks';
import { useCategories } from './hooks/useCategories';
import { useTheme }      from './hooks/useTheme';

import Header        from './components/Header';
import TaskInput     from './components/TaskInput';
import SearchBar     from './components/SearchBar';
import FilterBar     from './components/FilterBar';
import CategoryBar   from './components/CategoryBar';
import TaskList      from './components/TaskList';
import EmptyState    from './components/EmptyState';
import Footer        from './components/Footer';
import CategoryPanel from './components/CategoryPanel';

export default function App() {
  const [filter,      setFilter]      = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCatId, setActiveCatId] = useState(null);

  const { isDark, toggleTheme } = useTheme();
  const {
    tasks, addTask, toggleTask, removeTask, clearCompleted, reorderTask, clearCategoryFromTasks,
  } = useTasks();
  const { categories, addCategory, deleteCategory } = useCategories(clearCategoryFromTasks);

  function handleDeleteCategory(id) {
    deleteCategory(id);
    if (activeCatId === id) setActiveCatId(null);
  }

  function toggleActiveCat(id) {
    setActiveCatId(cur => cur === id ? null : id);
  }

  const visible = (() => {
    let result = tasks;
    if (filter === 'active')    result = result.filter(t => !t.completed);
    if (filter === 'completed') result = result.filter(t =>  t.completed);
    if (activeCatId) result = result.filter(t => t.categoryId === activeCatId);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t => t.text.toLowerCase().includes(q));
    }
    return result;
  })();

  const activeCount = tasks.filter(t => !t.completed).length;

  return (
    <div className="min-h-screen bg-app font-poppins flex items-start justify-center pt-10 pb-16 px-4">
      <div className="w-full max-w-md bg-white dark:bg-[#1e1e2e] rounded-2xl shadow-xl shadow-black/10 dark:shadow-black/40 overflow-hidden animate-fade-in">
        <Header isDark={isDark} onToggleTheme={toggleTheme} tasks={tasks} />

        <TaskInput categories={categories} onAdd={addTask} />

        <SearchBar query={searchQuery} onChange={setSearchQuery} />

        <FilterBar
          filter={filter}
          onFilter={setFilter}
          activeCount={activeCount}
          searchQuery={searchQuery}
        />

        <CategoryBar
          categories={categories}
          activeCatId={activeCatId}
          onSetActive={toggleActiveCat}
        />

        {visible.length === 0 ? (
          <EmptyState
            filter={filter}
            searchQuery={searchQuery}
            activeCatId={activeCatId}
            categories={categories}
          />
        ) : (
          <TaskList
            tasks={visible}
            categories={categories}
            searchQuery={searchQuery}
            onToggle={toggleTask}
            onDelete={removeTask}
            onReorder={reorderTask}
          />
        )}

        <Footer tasks={tasks} onClearCompleted={clearCompleted} />

        <CategoryPanel
          categories={categories}
          onAdd={addCategory}
          onDelete={handleDeleteCategory}
        />
      </div>
    </div>
  );
}
