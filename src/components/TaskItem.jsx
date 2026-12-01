function formatDate(value) {
  if (!value) return "";
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}

export default function TaskItem({ task, onToggle, onEdit, onDelete, notify }) {
  function handleEdit() {
    const updated = window.prompt("Edit task title:", task.title);
    if (updated === null) return;
    if (!updated.trim()) {
      notify("Task title cannot be empty.");
      return;
    }
    onEdit(task.id, updated.trim());
  }

  function handleDelete() {
    if (window.confirm(`Delete "${task.title}"?`)) onDelete(task.id);
  }

  return (
    <article className={`task${task.done ? " completed" : ""}`}>
      <input
        type="checkbox"
        className="check"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark ${task.title} ${task.done ? "pending" : "completed"}`}
      />

      <div className="task-info">
        <span className="task-title">{task.title}</span>
        <div className="task-meta">
          <span className="meta">{task.due ? `Due ${formatDate(task.due)}` : task.time}</span>
          <span className="status">{task.done ? "COMPLETED" : "PENDING"}</span>
          <span className={`priority ${task.priority}`}>{task.priority.toUpperCase()} PRIORITY</span>
        </div>
      </div>

      <div className="task-actions">
        <button className="action" type="button" onClick={handleEdit} aria-label={`Edit ${task.title}`}>
          Edit
        </button>
        <button className="action" type="button" onClick={handleDelete} aria-label={`Delete ${task.title}`}>
          Delete
        </button>
      </div>
    </article>
  );
}
