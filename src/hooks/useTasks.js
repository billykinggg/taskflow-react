import { useState, useEffect } from 'react';
import { uid } from '../utils';

const STORAGE_KEY = 'taskflow-v1';

function load() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch { return []; }
}

export function useTasks() {
  const [tasks, setTasks] = useState(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(text, categoryId = null) {
    const trimmed = text.trim();
    if (!trimmed) return false;
    setTasks(prev => [
      { id: uid(), text: trimmed, completed: false, categoryId, createdAt: Date.now() },
      ...prev,
    ]);
    return true;
  }

  function toggleTask(id) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }

  function removeTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  function clearCompleted() {
    setTasks(prev => prev.filter(t => !t.completed));
  }

  function reorderTask(fromId, toId, insertBefore) {
    setTasks(prev => {
      const next = [...prev];
      const fromIdx = next.findIndex(t => t.id === fromId);
      if (fromIdx === -1) return prev;
      const [moved] = next.splice(fromIdx, 1);
      const toIdx = next.findIndex(t => t.id === toId);
      next.splice(toIdx === -1 ? next.length : insertBefore ? toIdx : toIdx + 1, 0, moved);
      return next;
    });
  }

  function clearCategoryFromTasks(catId) {
    setTasks(prev => prev.map(t => t.categoryId === catId ? { ...t, categoryId: null } : t));
  }

  return { tasks, addTask, toggleTask, removeTask, clearCompleted, reorderTask, clearCategoryFromTasks };
}
