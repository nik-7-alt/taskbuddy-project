import { useEffect, useState } from "react";
import "./style.css";

const STORAGE_KEY = "taskbuddy_tasks";

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [taskText, setTaskText] = useState("");
  const [category, setCategory] = useState("Work");
  const [priority, setPriority] = useState("Medium");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage errors
    }
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = taskText.trim();
    if (!trimmed) return;

    const newTask = {
      id: Date.now(),
      text: trimmed,
      category,
      priority,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setTaskText("");
  };

  const handleToggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleStartEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const handleSaveEdit = (id) => {
    const trimmed = editText.trim();
    if (!trimmed) return;

    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, text: trimmed } : task))
    );
    setEditingId(null);
    setEditText("");
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditText("");
    }
  };

  const handleClearAll = () => {
    setTasks([]);
    setEditingId(null);
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const completionRate =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="app">
      <header>
        <h1 className="title">TaskBuddy</h1>
        <p className="tagline">Add, update, delete, and track your tasks</p>
      </header>

      <form className="task-form" onSubmit={handleAddTask}>
        <div id="inp">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
          />
          <button type="submit">Add Task</button>
        </div>

        <div id="btns">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Category"
          >
            <option value="Work">Work</option>
            <option value="Study">Study</option>
            <option value="Personal">Personal</option>
          </select>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            aria-label="Priority"
          >
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
        </div>
      </form>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.completed ? "completed" : ""}>
            <div>
              {editingId === task.id ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSaveEdit(task.id);
                    if (e.key === "Escape") setEditingId(null);
                  }}
                />
              ) : (
                <span>{task.text}</span>
              )}
              <small>
                {task.category} • {task.priority}
              </small>
            </div>

            <div>
              <button type="button" onClick={() => handleToggleComplete(task.id)}>
                {task.completed ? "Undo" : "Complete"}
              </button>

              {editingId === task.id ? (
                <button type="button" onClick={() => handleSaveEdit(task.id)}>
                  Save
                </button>
              ) : (
                <button type="button" onClick={() => handleStartEdit(task)}>
                  Edit
                </button>
              )}

              <button type="button" onClick={() => handleDeleteTask(task.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="progress-tracker">
        <p>
          Completed {completedTasks} of {totalTasks} tasks ({completionRate}%)
        </p>
        <div className="progress-bar">
          <div
            className="progress"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>

      {tasks.length > 0 && (
        <button type="button" className="clear-btn" onClick={handleClearAll}>
          Clear All Tasks
        </button>
      )}
    </div>
  );
}

export default App;
