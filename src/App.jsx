import { useRef, useState } from "react";
import Header from "./components/Header";
import Stats from "./components/Stats";
import TaskForm from "./components/TaskForm";
import TaskFilters from "./components/TaskFilters";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import "./App.css";

const initialTasks = [
  { id: 1, title: "Review project proposal for Q2 launch", time: "9:30 AM", priority: "high", due: "", done: true },
  { id: 2, title: "Schedule team standup meeting", time: "10:15 AM", priority: "medium", due: "", done: false },
  { id: 3, title: "Update wireframes for settings page", time: "11:00 AM", priority: "low", due: "", done: false },
  { id: 4, title: "Prepare weekly progress report", time: "1:45 PM", priority: "medium", due: "", done: true },
  { id: 5, title: "Fix navigation bug on mobile layout", time: "3:00 PM", priority: "high", due: "", done: false },
];

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("all");
  const [toast, setToast] = useState("");

  const toastTimer = useRef(null);

  function notify(message) {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 1800);
  }

  function addTask({ title, priority, due }) {
    const newTask = { id: Date.now(), title, time: "Just now", priority, due, done: false };
    setTasks((prev) => [newTask, ...prev]);
    setFilter("all");
    notify("Task added.");
  }

  function toggleTask(id) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function editTask(id, title) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)));
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const visibleTasks = tasks.filter((t) =>
    filter === "all" ? true : filter === "completed" ? t.done : !t.done
  );

  return (
    <div className="app">
      <Header onSettings={() => notify("Settings page is not part of this design preview.")} />

      <main>
        <section className="content">
          <h1>Your Tasks</h1>
          <p className="subtitle">Stay organized. Keep it simple.</p>

          <Stats tasks={tasks} />
          <TaskForm onAdd={addTask} />
          <TaskFilters current={filter} onChange={setFilter} />
          <TaskList
            tasks={visibleTasks}
            filter={filter}
            onToggle={toggleTask}
            onEdit={editTask}
            onDelete={deleteTask}
            notify={notify}
          />
        </section>
      </main>

      <Footer />
      <Toast message={toast} />
    </div>
  );
}
