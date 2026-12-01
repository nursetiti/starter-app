import TaskItem from "./TaskItem";

export default function TaskList({ tasks, filter, onToggle, onEdit, onDelete, notify }) {
  if (tasks.length === 0) {
    return (
      <div className="task-list">
        <div className="empty">
          {filter === "all" ? "No tasks yet. Add your first task above." : `No ${filter} tasks.`}
        </div>
      </div>
    );
  }

  return (
    <div className="task-list" aria-live="polite">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          notify={notify}
        />
      ))}
    </div>
  );
}
