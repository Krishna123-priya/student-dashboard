import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Growth() {
  const navigate = useNavigate();

  const [progress, setProgress] = useState(0);
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [streak, setStreak] = useState(0);

  const addTask = () => {
    if (task === "") return;
    setTasks([...tasks, task]);
    setTask("");
    setProgress(progress + 10);
    setStreak(streak + 1);
  };

  return (
    <div>
      <nav className="top-nav">
        <button onClick={() => navigate("/")}>Dashboard</button>
        <button onClick={() => navigate("/growth")}>Growth</button>
        <button onClick={() => navigate("/trends")}>Trends</button>
      </nav>

      <h1 className="main-title">🚀 Growth Planner</h1>

      <div className="growth-wrapper">
        <div className="growth-card">
          <h3>📊 Progress</h3>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: progress + "%" }}></div>
          </div>
          <p>{progress}%</p>
        </div>

        <div className="growth-card">
          <h3>📝 Tasks</h3>

          <div className="task-row">
            <input
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Enter task"
            />
            <button onClick={addTask}>Add</button>
          </div>

          <ul className="task-list">
            {tasks.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>

        <div className="growth-card">
          <h3>🔥 Streak</h3>
          <div className="streak-circle">
            {streak}
            <span>Days</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Growth;