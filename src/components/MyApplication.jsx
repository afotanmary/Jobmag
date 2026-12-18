import React from "react";
import "./css/MyApplication.css";
import Footer from "./Footer";

const MyApplications = () => {
  return (
    <>
      <section className="myapp_holder">
        <article className="myapp_side">
          <div className="myapp_profile">
            <h2>Nnacheta Chidera</h2>
            <p>Job Seeker</p>
          </div>
          <div className="myapp_menu">
            <button className="myapp_item">Dashboard</button>
            <button className="myapp_item">Saved Jobs</button>
            <button className="myapp_item myapp_item_active">
              My Applications
            </button>
            <button className="myapp_item">My Profile</button>
            <button className="myapp_item">Settings</button>
            <button className="myapp_item">Log Out</button>
          </div>
        </article>

        <article className="myapp_main">
          <h2 className="myapp_title">My Applications</h2>

          <div className="myapp_tabs">
            <button className="myapp_tab myapp_tab_active">All (12)</button>
            <button className="myapp_tab">Pending (5)</button>
            <button className="myapp_tab">Reviewed (3)</button>
            <button className="myapp_tab">Short listed (5)</button>
            <button className="myapp_tab">Rejected (0)</button>
          </div>

          <div className="myapp_list">
            <div className="myapp_card">
              <div className="myapp_info">
                <h3>Digital Marketing Manager</h3>
                <p>Zenith Media · Dec 30, 2026</p>
              </div>
              <span className="myapp_badge myapp_pending">Pending</span>
            </div>

            <div className="myapp_card">
              <div className="myapp_info">
                <h3>Frontend Developer</h3>
                <p>Tech Solutions · Dec 30, 2026</p>
              </div>
              <span className="myapp_badge myapp_reviewed">Reviewed</span>
            </div>

            <div className="myapp_card">
              <div className="myapp_info">
                <h3>Frontend Developer</h3>
                <p>Tech Solutions · Dec 30, 2026</p>
              </div>
              <span className="myapp_badge myapp_reviewed">Reviewed</span>
            </div>

            <div className="myapp_card">
              <div className="myapp_info">
                <h3>Product Designer</h3>
                <p>Creative Hub · Dec 30, 2026</p>
              </div>
              <span className="myapp_badge myapp_shortlisted">Shortlisted</span>
            </div>
          </div>
        </article>
      </section>
      <Footer />
    </>
  );
};

export default MyApplications;
