import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [due, setDue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd({ title: trimmed, priority, due });
    setTitle("");
    setPriority("medium");
    setDue("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="add-form">
        <input
          type="text"
          placeholder="What needs to be done?"
          maxLength={100}
          required
          aria-label="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="primary" type="submit">+ Add Task</button>
      </div>
      <div className="details-row">
        <select aria-label="Task priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="medium">Medium priority</option>
          <option value="high">High priority</option>
          <option value="low">Low priority</option>
        </select>
        <input type="date" aria-label="Due date" value={due} onChange={(e) => setDue(e.target.value)} />
      </div>
    </form>
  );
}
