import { useState, useRef } from 'react';
import TaskItem from './TaskItem';

export default function TaskList({ tasks, categories, searchQuery, onToggle, onDelete, onReorder }) {
  const [draggingId, setDraggingId] = useState(null);
  const [dropTarget, setDropTarget] = useState({ id: null, pos: null });
  const dragSrcRef = useRef(null);

  function handleDragStart(taskId) {
    dragSrcRef.current = taskId;
    setTimeout(() => setDraggingId(taskId), 0);
  }

  function handleDragEnd() {
    setDraggingId(null);
    setDropTarget({ id: null, pos: null });
    dragSrcRef.current = null;
  }

  function handleDragOver(e, taskId) {
    if (!dragSrcRef.current || dragSrcRef.current === taskId) return;
    e.preventDefault();
    const el = e.currentTarget;
    const { top, height } = el.getBoundingClientRect();
    const pos = e.clientY < top + height / 2 ? 'above' : 'below';
    if (dropTarget.id !== taskId || dropTarget.pos !== pos) {
      setDropTarget({ id: taskId, pos });
    }
  }

  function handleDragLeave(e, taskId) {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setDropTarget(dt => dt.id === taskId ? { id: null, pos: null } : dt);
    }
  }

  function handleDrop(e, taskId) {
    e.preventDefault();
    if (!dragSrcRef.current || dragSrcRef.current === taskId) return;
    const insertBefore = dropTarget.pos === 'above';
    onReorder(dragSrcRef.current, taskId, insertBefore);
    setDropTarget({ id: null, pos: null });
  }

  if (tasks.length === 0) return null;

  return (
    <ul className="px-3 py-1 space-y-0.5">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          categories={categories}
          searchQuery={searchQuery}
          onToggle={onToggle}
          onDelete={onDelete}
          isDragging={draggingId === task.id}
          dropPos={dropTarget.id === task.id ? dropTarget.pos : null}
          onDragStart={() => handleDragStart(task.id)}
          onDragEnd={handleDragEnd}
          onDragOver={e => handleDragOver(e, task.id)}
          onDragLeave={e => handleDragLeave(e, task.id)}
          onDrop={e => handleDrop(e, task.id)}
        />
      ))}
    </ul>
  );
}
