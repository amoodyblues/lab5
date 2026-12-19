import { useState } from 'react';

export default function Task({ task, onToggle, onDelete, onEdit }) {
  const [draft, setDraft] = useState(task.title);

  const handleSave = () => {
    const trimmed = draft.trim();
    if (!trimmed) {
      setDraft(task.title);
      return;
    }
    onEdit(task.id, trimmed);
    setDraft(trimmed);
  };

  return (
    <li className={task.completed ? 'task completed' : 'task'}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      <input
        className="task-title"
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSave()}
      />
      <button onClick={handleSave} disabled={draft.trim() === task.title}>
        Сохранить
      </button>
      <button className="danger" onClick={() => onDelete(task.id)}>
        Удалить
      </button>
    </li>
  );
}
