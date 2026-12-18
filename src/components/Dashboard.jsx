import React from "react";
import "./css/Dashboard.css";

const Dashboard = () => {
  return (
    <section className="dashboard_holder">
      <aside className="side_bar">
        <div className="user_info">
          <h3>Nnacheta Chidera</h3>
          <p>Job Seeker</p>
        </div>
        <nav className="nav_list">
          <button className="nav_item nav_active">Dashboard</button>
          <button className="nav_item">Saved Jobs</button>
          <button className="nav_item">My Applications</button>
          <button className="nav_item">My Profile</button>
          <button className="nav_item">Settings</button>
          <button className="nav_item">Log Out</button>
        </nav>
      </aside>

      <article className="main_panel">
        <div className="welcome_text">
          <h1>Welcome back, Chidera!</h1>
          <p>Here’s your job search overview.</p>
        </div>

        <div className="stats_row">
          <div className="stat_card">
            <h2>12</h2>
            <div className="stat_text">
              <h4>Saved Jobs</h4>
              <p>Your job search</p>
            </div>
          </div>
          <div className="stat_card">
            <h2>5</h2>
            <div className="stat_text">
              <h4>Applications</h4>
              <p>Your job search</p>
            </div>
          </div>
          <div className="stat_card">
            <h2>3</h2>
            <div className="stat_text">
              <h4>Alerts</h4>
              <p>Your job search</p>
            </div>
          </div>
        </div>

        <div className="recent_header">
          <h2>Recent Applications</h2>
          <a href="#">View all →</a>
        </div>

        <div className="application_list">
          <div className="application_card">
            <div className="application_info">
              <h3>Digital Marketing Manager</h3>
              <p>Zenith Media · Nov 10, 2025</p>
            </div>
            <div className="status_pill">
              <p>Under Review</p>
            </div>
          </div>
          <div className="application_card">
            <div className="application_info">
              <h3>Frontend Developer</h3>
              <p>Tech Solutions · Nov 8, 2025</p>
            </div>
            <div className="status_pill">
              <p>Shortlisted</p>
            </div>
          </div>
          <div className="application_card">
            <div className="application_info">
              <h3>Product Designer</h3>
              <p>Creative Hub · Nov 5, 2025</p>
            </div>
            <div className="status_pill">
              <p>Rejected</p>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
};

export default Dashboard;
