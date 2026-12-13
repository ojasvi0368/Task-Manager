import { useState } from "react";

export default function TaskCard({ task, canBack, canForward, onMove, onEdit, onRemove }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  const today = new Date().toISOString().slice(0, 10);
  const overdue = task.due && task.due < today && task.status !== "done";

  const save = () => {
    if (draft.trim()) onEdit(task.id, draft.trim());
    else setDraft(task.title);
    setEditing(false);
  };

  return (
    <article className={`card p-${task.priority}`}>
      {editing ? (
        <input
          autoFocus
          value={draft}
          aria-label="Edit title"
          onChange={(e) => setDraft(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => e.key === "Enter" && save()}
        />
      ) : (
        <h3 onDoubleClick={() => setEditing(true)} title="Double-click to edit">{task.title}</h3>
      )}
      <p className="meta">
        {task.priority} priority
        {task.due && <span className={overdue ? "late" : ""}> · due {task.due}{overdue ? " (overdue)" : ""}</span>}
      </p>
      <div className="actions">
        <button disabled={!canBack} onClick={() => onMove(task.id, -1)} aria-label="Move back">←</button>
        <button disabled={!canForward} onClick={() => onMove(task.id, 1)} aria-label="Move forward">→</button>
        <button className="del" onClick={() => onRemove(task.id)}>Delete</button>
      </div>
    </article>
  );
}
