import "../styles/DashboardPreview.css";

function DashboardPreview() {
  return (
    <div className="dashboard-card">

      <div className="dashboard-header">
        <h3>Dashboard</h3>
      </div>

      <div className="welcome-card">
        <h2>Welcome back, Sunshine 👋</h2>
        <p>Let's make today productive!</p>
      </div>

      <div className="stats-grid">

        <div className="mini-card">
          <h4>Events</h4>
          <p>12</p>
        </div>

        <div className="mini-card">
          <h4>Resources</h4>
          <p>48</p>
        </div>

        <div className="mini-card">
          <h4>Achievements</h4>
          <p>3</p>
        </div>

        <div className="mini-card">
          <h4>Security</h4>
          <p>92%</p>
        </div>

      </div>

    </div>
  );
}

export default DashboardPreview;