function TaskList({ tasks, updateTask, deleteTask }) {
  const toggleComplete = (index) => {
    const updatedTask = {
      ...tasks[index],
      completed: !tasks[index].completed,
    };
    updateTask(updatedTask, index);
  };

  return (
    <ul className="task-list">
      {tasks.map((item, index) => (
        <li key={index} className={item.completed ? "completed" : ""}>
          <div>
            <span>{item.text}</span>
            <small>
              ({item.priority}, {item.category})
            </small>
          </div>
          <div>
            <button type="button" onClick={() => toggleComplete(index)}>
              {item.completed ? "Undo" : "Complete"}
            </button>
            <button type="button" onClick={() => deleteTask(index)}>
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
