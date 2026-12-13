import { useMemo, useState } from "react";
import useLocalStorage from "./useLocalStorage";
import { COLUMNS, PRIORITIES } from "./constants";
import TaskForm from "./components/TaskForm";
import Column from "./components/Column";
import "./App.css";

const seed = [
  { id: "1", title: "Sketch the landing page", priority: "high", due: "", status: "doing" },
  { id: "2", title: "Write README for the project", priority: "medium", due: "", status: "todo" },
  { id: "3", title: "Set up the repository", priority: "low", due: "", status: "done" },
];

export default function App() {
  const [tasks, setTasks] = useLocalStorage("plankboard.tasks", seed);
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState("all");

  const addTask = (task) =>
    setTasks((prev) => [{ id: crypto.randomUUID(), status: "todo", ...task }, ...prev]);

  const moveTask = (id, step) =>
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next = COLUMNS[COLUMNS.findIndex((c) => c.id === t.status) + step];
        return next ? { ...t, status: next.id } : t;
      })
    );

  const editTask = (id, title) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)));

  const removeTask = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));

  const visible = useMemo(
    () =>
      tasks.filter(
        (t) =>
          t.title.toLowerCase().includes(query.toLowerCase()) &&
          (priority === "all" || t.priority === priority)
      ),
    [tasks, query, priority]
  );

  const doneCount = tasks.filter((t) => t.status === "done").length;
  const percent = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  return (
    <main className="app">
      <header className="top">
        <div>
          <h1>Plankboard</h1>
          <p className="sub">{doneCount} of {tasks.length} tasks finished</p>
        </div>
        <div className="meter" role="progressbar" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100">
          <div style={{ width: `${percent}%` }} />
        </div>
      </header>

      <TaskForm onAdd={addTask} />

      <div className="filters">
        <input
          type="search"
          placeholder="Search tasks"
          aria-label="Search tasks"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select aria-label="Filter by priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="all">All priorities</option>
          {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      <section className="board">
        {COLUMNS.map((col, i) => (
          <Column
            key={col.id}
            column={col}
            isFirst={i === 0}
            isLast={i === COLUMNS.length - 1}
            tasks={visible.filter((t) => t.status === col.id)}
            onMove={moveTask}
            onEdit={editTask}
            onRemove={removeTask}
          />
        ))}
      </section>
    </main>
  );
}
