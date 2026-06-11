import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const userEmail =
    localStorage.getItem("userEmail") || "Student";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");

    alert("Logged Out Successfully");

    navigate("/login");
  };

  return (
    <div className="dashboard-page">

      <div className="dashboard-header">

        <div>
          <h1>Dashboard</h1>
          <p>
            Welcome back, {userEmail} 👋
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="logout-btn"
        >
          Logout
        </button>

      </div>

      <div className="dashboard-stats">

        <div className="stat-card">
          <h3>📅 Events</h3>
          <p>12</p>
        </div>

        <div className="stat-card">
          <h3>📚 Resources</h3>
          <p>48</p>
        </div>

        <div className="stat-card">
          <h3>🏆 Achievements</h3>
          <p>3</p>
        </div>

        <div className="stat-card">
          <h3>🛡️ Security</h3>
          <p>92%</p>
        </div>

      </div>

      <div className="dashboard-content">

        <div className="recent-events">
          <h2>Upcoming Events</h2>

          <ul>
            <li>AI Workshop</li>
            <li>Hackathon 2026</li>
            <li>Web Development Bootcamp</li>
          </ul>
        </div>

        <div className="quick-actions">

          <h2>Quick Actions</h2>

          <button onClick={() => navigate("/events")}>
            Browse Events
          </button>

          <button
  onClick={() =>
    navigate("/resources")
  }
>
  Resources
</button>

          <button onClick={() => navigate("/upload-resource")}>
            Upload Resource
          </button>

          <button onClick={() => navigate("/trust-center")}>
            Trust Center
          </button>
          <button
  onClick={() => navigate("/create-event")}
>
  Create Event
</button>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;