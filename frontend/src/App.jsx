import { useEffect, useState } from "react";
import { api } from "./api";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const run = async (fn) => {
    setError("");
    try {
      await fn();
    } catch (e) {
      setError(`${e.message}. Check that Django is running and the API URL is correct.`);
    }
  };

  const load = () =>
    run(async () => {
      setTasks(await api.list());
      setLoading(false);
    }).finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  const addTask = (e) => {
    e.preventDefault();
    const text = title.trim();
    if (!text) return;
    run(async () => {
      const created = await api.create({ title: text });
      setTasks((t) => [...t, created]);
      setTitle("");
    });
  };

  const toggle = (task) =>
    run(async () => {
      const updated = await api.update(task.id, { completed: !task.completed });
      setTasks((t) => t.map((x) => (x.id === task.id ? updated : x)));
    });

  const saveEdit = (task) => {
    const text = editText.trim();
    if (!text || text === task.title) return setEditingId(null);
    run(async () => {
      const updated = await api.update(task.id, { title: text });
      setTasks((t) => t.map((x) => (x.id === task.id ? updated : x)));
      setEditingId(null);
    });
  };

  const remove = (task) =>
    run(async () => {
      await api.remove(task.id);
      setTasks((t) => t.filter((x) => x.id !== task.id));
    });

  const open = tasks.filter((t) => !t.completed).length;

  return (
    <main className="page">
      <header>
        <h1>Tasks</h1>
        <p className="count">
          {tasks.length === 0 ? "Nothing to do yet" : `${open} open, ${tasks.length - open} done`}
        </p>
      </header>

      <form className="add" onSubmit={addTask}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs doing?"
          aria-label="New task"
        />
        <button type="submit">Add task</button>
      </form>

      {error && <p className="error" role="alert">{error}</p>}

      {loading ? (
        <p className="muted">Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p className="muted">Add your first task above.</p>
      ) : (
        <ul className="list">
          {tasks.map((task) => (
            <li key={task.id} className={task.completed ? "done" : ""}>
              <input
                type="checkbox"
                checked={!!task.completed}
                onChange={() => toggle(task)}
                aria-label={`Mark "${task.title}" as ${task.completed ? "open" : "done"}`}
              />
              {editingId === task.id ? (
                <input
                  className="edit"
                  autoFocus
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onBlur={() => saveEdit(task)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveEdit(task);
                    if (e.key === "Escape") setEditingId(null);
                  }}
                />
              ) : (
                <span className="title">{task.title}</span>
              )}
              <div className="actions">
                <button
                  className="ghost"
                  onClick={() => {
                    setEditingId(task.id);
                    setEditText(task.title);
                  }}
                >
                  Edit
                </button>
                <button className="ghost danger" onClick={() => remove(task)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
