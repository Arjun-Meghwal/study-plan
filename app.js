import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (task.trim() === '') return;
    setTasks([...tasks, task.trim()]);
    setTask('');
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  };

  return (
    <div className="container">
      <header>
        <h1>📚 Study Planner</h1>
      </header>

      <form onSubmit={addTask} className="task-form">
        <input
          type="text"
          placeholder="Add a study task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="submit">➕ Add</button>
      </form>

      <ul className="task-list">
        {tasks.length === 0 ? (
          <p>No tasks yet. Start planning your study time! 🎯</p>
        ) : (
          tasks.map((item, index) => (
            <li key={index}>
              <span>{item}</span>
              <button onClick={() => deleteTask(index)}>❌</button>
            </li>
          ))
        )}
      </ul>

      <footer>
        <p>© {new Date().getFullYear()} Made with ❤️ by You</p>
      </footer>
    </div>
  );
}

export default App;
