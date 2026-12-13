import { useState } from "react";
import { PRIORITIES } from "../constants";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [due, setDue] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), priority, due });
    setTitle("");
    setDue("");
  };

  return (
    <form className="new" onSubmit={submit}>
      <input
        placeholder="What needs doing?"
        aria-label="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select aria-label="Priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
        {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
      </select>
      <input type="date" aria-label="Due date" value={due} onChange={(e) => setDue(e.target.value)} />
      <button type="submit">Add task</button>
    </form>
  );
}
