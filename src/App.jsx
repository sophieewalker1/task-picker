import { useEffect, useState } from "react";

const STORAGE_KEY = "task-picker-tasks";

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function pickRandomIndex(length) {
  return Math.floor(Math.random() * length);
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [input, setInput] = useState("");
  const [pickedIndex, setPickedIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setTasks((prev) => [...prev, text]);
    setInput("");
    setPickedIndex(null);
  }

  function removeTask(index) {
    setTasks((prev) => prev.filter((_, i) => i !== index));
    setPickedIndex((prev) => {
      if (prev === null) return null;
      if (prev === index) return null;
      if (prev > index) return prev - 1;
      return prev;
    });
  }

  function handlePick() {
    if (tasks.length === 0) {
      setPickedIndex(null);
      return;
    }
    setPickedIndex(pickRandomIndex(tasks.length));
  }

  return (
    <main className="app">
      <h1>Task Picker</h1>
      <p className="subtitle">Add tasks, then let fate decide.</p>

      <form onSubmit={addTask} className="add-form">
        <input
          type="text"
          placeholder="Add a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {tasks.length > 0 ? (
        <ul className="task-list" aria-live="polite">
          {tasks.map((task, i) => (
            <li
              key={`${task}-${i}`}
              className={pickedIndex === i ? "picked" : undefined}
              aria-current={pickedIndex === i ? "true" : undefined}
            >
              <span>{task}</span>
              <button
                type="button"
                className="remove"
                onClick={() => removeTask(i)}
                aria-label={`Remove ${task}`}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty">No tasks yet — add one above.</p>
      )}

      <button
        type="button"
        className="pick"
        onClick={handlePick}
        disabled={tasks.length === 0}
      >
        Pick one for me
      </button>
    </main>
  );
}
