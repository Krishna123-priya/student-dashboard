import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="top-nav">
      <button onClick={() => navigate("/")}>Dashboard</button>
      <button onClick={() => navigate("/growth")}>Growth</button>
      <button onClick={() => navigate("/trends")}>Trends</button>
    </nav>
  );
}

export default Navbar;