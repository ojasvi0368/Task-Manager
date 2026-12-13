import TaskCard from "./TaskCard";

export default function Column({ column, tasks, isFirst, isLast, onMove, onEdit, onRemove }) {
  return (
    <div className="column">
      <h2>
        {column.title} <span className="count">{tasks.length}</span>
      </h2>
      {tasks.length === 0 && <p className="empty">Nothing here yet.</p>}
      {tasks.map((t) => (
        <TaskCard
          key={t.id}
          task={t}
          canBack={!isFirst}
          canForward={!isLast}
          onMove={onMove}
          onEdit={onEdit}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}
