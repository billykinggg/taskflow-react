import { useState, useEffect } from 'react';
import { uid } from '../utils';

const CATS_KEY = 'taskflow-cats-v1';

function load() {
  try { return JSON.parse(localStorage.getItem(CATS_KEY)) || []; }
  catch { return []; }
}

export function useCategories(clearCategoryFromTasks) {
  const [categories, setCategories] = useState(load);

  useEffect(() => {
    localStorage.setItem(CATS_KEY, JSON.stringify(categories));
  }, [categories]);

  function addCategory(name, color) {
    const trimmed = name.trim();
    if (!trimmed) return false;
    if (categories.some(c => c.name.toLowerCase() === trimmed.toLowerCase())) return false;
    setCategories(prev => [...prev, { id: uid(), name: trimmed, color }]);
    return true;
  }

  function deleteCategory(id) {
    setCategories(prev => prev.filter(c => c.id !== id));
    clearCategoryFromTasks(id);
  }

  return { categories, addCategory, deleteCategory };
}
