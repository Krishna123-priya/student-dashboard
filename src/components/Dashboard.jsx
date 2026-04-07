import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [skillScore, setSkillScore] = useState(0);
  const [careerMatch, setCareerMatch] = useState(0);
  const [careerResult, setCareerResult] = useState("Your result will appear here");
  const [recommendation, setRecommendation] = useState("Suggestions will appear here");
  const [resume, setResume] = useState("");
  const [switchResult, setSwitchResult] = useState("");

  const [frontBar, setFrontBar] = useState(0);
  const [backBar, setBackBar] = useState(0);
  const [codeBar, setCodeBar] = useState(0);

  const [form, setForm] = useState({
    category: "",
    languages: "",
    frontend: "",
    backend: "",
    database: "",
    tools: "",
    level: "Beginner",
    leetcode: "",
    hackerrank: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const predictCareer = () => {
    // Example prediction values
    setSkillScore(70);
    setCareerMatch(75);
    setCareerResult("Full Stack Developer");
    setRecommendation("Improve backend + DSA");

    setFrontBar(80);
    setBackBar(60);
    setCodeBar(70);

    setResume(`
      <p><b>Category:</b> ${form.category || "-"}</p>
      <p><b>Language:</b> ${form.languages || "-"}</p>
      <p><b>Frontend:</b> ${form.frontend || "-"}</p>
      <p><b>Backend:</b> ${form.backend || "-"}</p>
      <p><b>LeetCode Score:</b> ${form.leetcode || "-"}</p>
    `);
  };

  const simulateCareer = () => {
    setSwitchResult("You can switch with consistent practice 🚀");
  };

  return (
    <div>
      {/* NAVBAR */}
      <nav className="top-nav">
        <button onClick={() => navigate("/")}>Dashboard</button>
        <button onClick={() => navigate("/growth")}>Growth</button>
        <button onClick={() => navigate("/trends")}>Trends</button>
      </nav>

      <h1>🚀 Student Career Dashboard</h1>

      {/* INPUT SECTION */}
      <div className="top-section">
        <select id="category" onChange={handleChange}>
          <option value="">Select Category</option>
          <option>Web Development</option>
          <option>Data Science</option>
        </select>

        <select id="languages" onChange={handleChange}>
          <option value="">Language</option>
          <option>JavaScript</option>
          <option>Python</option>
        </select>

        <select id="frontend" onChange={handleChange}>
          <option value="">Frontend</option>
          <option>React</option>
        </select>

        <select id="backend" onChange={handleChange}>
          <option value="">Backend</option>
          <option>Node.js</option>
        </select>

        <input type="number" id="leetcode" placeholder="LeetCode Score" onChange={handleChange} />

        <button onClick={predictCareer}>Analyze</button>
      </div>

      {/* CARDS */}
      <section className="cards-section">
        <div className="cards">
          <div className="card">
            <h3>Skill Score</h3>
            <p>{skillScore}%</p>
          </div>
          <div className="card">
            <h3>Career Match</h3>
            <p>{careerMatch}%</p>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section>
        <h2>Career Prediction</h2>
        <p>{careerResult}</p>
      </section>

      <section>
        <h2>Recommendation</h2>
        <p>{recommendation}</p>
      </section>

      <section>
        <h2>Mini Resume</h2>
        <div dangerouslySetInnerHTML={{ __html: resume }}></div>
      </section>

      {/* SKILL BARS */}
      <section>
        <h2>Skill Levels</h2>

        <div className="skill-bar">
          <span className="skill-label">Frontend</span>
          <div className="bar-container">
            <div className="bar-fill" style={{ width: frontBar + "%" }}></div>
          </div>
        </div>

        <div className="skill-bar">
          <span className="skill-label">Backend</span>
          <div className="bar-container">
            <div className="bar-fill" style={{ width: backBar + "%" }}></div>
          </div>
        </div>

        <div className="skill-bar">
          <span className="skill-label">Coding</span>
          <div className="bar-container">
            <div className="bar-fill" style={{ width: codeBar + "%" }}></div>
          </div>
        </div>
      </section>

      {/* CAREER SWITCH */}
      <section>
        <h2>Career Switch</h2>
        <button onClick={simulateCareer}>Simulate</button>
        <p>{switchResult}</p>
      </section>
    </div>
  );
}

export default Dashboard;