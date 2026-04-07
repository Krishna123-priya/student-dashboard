import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Trends() {
  const navigate = useNavigate();
  const [year, setYear] = useState("2026");

  return (
    <div>

      {/* NAVBAR */}
      <nav className="top-nav">
        <button onClick={() => navigate("/")}>Dashboard</button>
        <button onClick={() => navigate("/growth")}>Growth</button>
        <button onClick={() => navigate("/trends")}>Trends</button>
      </nav>

      <h1 className="main-title">Job Market Trends</h1>

      {/* YEAR */}
      <div className="trends-box">
        <h3>Select Year</h3>
        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option>2026</option>
          <option>2025</option>
          <option>2024</option>
        </select>
      </div>

      {/* GRAPH */}
      <div className="trends-box">
        <h3>📊 Job Demand ({year})</h3>

        <div className="chart-dark">
          <div className="bar-chart">

            <div className="bar green" style={{ height: "80%" }}>
              <span>Full Stack</span>
            </div>

            <div className="bar blue" style={{ height: "70%" }}>
              <span>Data Science</span>
            </div>

            <div className="bar yellow" style={{ height: "90%" }}>
              <span>AI</span>
            </div>

            <div className="bar purple" style={{ height: "65%" }}>
              <span>Cloud</span>
            </div>

            <div className="bar red" style={{ height: "60%" }}>
              <span>Cyber</span>
            </div>

          </div>
        </div>
      </div>

      {/* ROLES */}
      <div className="trends-box">
        <h3>Top Trending Roles</h3>
        <ul className="trend-list">
          <li>AI Engineer</li>
          <li>Cloud Engineer</li>
          <li>Cyber Security Engineer</li>
          <li>Data Engineer</li>
          <li>MLOps Engineer</li>
        </ul>
      </div>

      {/* SKILLS */}
      <div className="trends-box">
        <h3>Skills in Demand</h3>

        <div className="skills-tags">
          <span>Deep Learning</span>
          <span>Kubernetes</span>
          <span>Docker</span>
          <span>Data Pipelines</span>
          <span>AWS/GCP</span>
          <span>System Design</span>
        </div>
      </div>

    </div>
  );
}

export default Trends;