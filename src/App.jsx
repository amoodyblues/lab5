import { useEffect, useState } from 'react';
import AddTaskForm from './components/AddTaskForm.jsx';
import Filter from './components/Filter.jsx';
import TaskList from './components/TaskList.jsx';

const STORAGE_KEY = 'tasks';

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [showCompleted, setShowCompleted] = useState(true);
  const [showActive, setShowActive] = useState(true);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title) => {
    setTasks((prev) => [...prev, { id: Date.now(), title, completed: false }]);
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const editTask = (id, title) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)));
  };

  const visibleTasks = tasks.filter((t) =>
    t.completed ? showCompleted : showActive
  );

  return (
    <div className="app">
      <h1>Список задач</h1>
      <AddTaskForm onAdd={addTask} />
      <Filter
        showCompleted={showCompleted}
        showActive={showActive}
        onChangeCompleted={setShowCompleted}
        onChangeActive={setShowActive}
      />
      <TaskList
        tasks={visibleTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </div>
  );
}
