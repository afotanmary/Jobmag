import React from "react";
import "../css/EmployerHome.css";

const EmployerHome = () => {
  return (
    <section className="emphome_holder">
      <article className="emphome_hero">
        <div className="emphome_hero_text">
          <p className="emphome_eyebrow">For Employers</p>
          <h1 className="emphome_headline">
            Post jobs and find your next hire
          </h1>
          <p className="emphome_sub">
            Reach job seekers across Nigeria with MyJobMag. Post job openings,
            review applications, and shortlist candidates.
          </p>
        </div>
        <img
          className="emphome_hero_img"
          src="src/assets/employer-hero.png"
          alt=""
        />
      </article>

      <article className="emphome_top">
        <div className="emphome_welcome">
          <h2 className="emphome_title">Employer dashboard</h2>
          <p className="emphome_welcome_text">
            Welcome back, Ada. Here's what needs your attention.
          </p>
        </div>
        <button className="emphome_post_btn">Post a job</button>
      </article>

      <article className="emphome_stats">
        <div className="emphome_stat">
          <h2 className="emphome_stat_number">12</h2>
          <p className="emphome_stat_label">Active jobs</p>
        </div>
        <div className="emphome_stat">
          <h2 className="emphome_stat_number">248</h2>
          <p className="emphome_stat_label">Total applications</p>
        </div>
        <div className="emphome_stat">
          <h2 className="emphome_stat_number">36</h2>
          <p className="emphome_stat_label">Shortlisted</p>
        </div>
      </article>

      <article className="emphome_verified">
        <h4 className="emphome_verified_title">Company verified</h4>
        <p className="emphome_verified_text">
          Kora Technologies can publish jobs and display its verified employer
          badge.
        </p>
      </article>

      <article className="emphome_recent">
        <h3 className="emphome_recent_title">Recent applications</h3>

        <div className="emphome_row">
          <div className="emphome_person">
            <h4 className="emphome_name">Nnacheta Chidera</h4>
            <p className="emphome_role">
              Digital Marketer · Applied 12 Jun 2026
            </p>
          </div>
          <div className="emphome_action">
            <span className="emphome_badge emphome_shortlisted">
              Shortlisted
            </span>
            <button className="emphome_open_btn">Open application</button>
          </div>
        </div>

        <div className="emphome_row">
          <div className="emphome_person">
            <h4 className="emphome_name">Abubakar Musa</h4>
            <p className="emphome_role">
              Frontend Developer · Applied 12 Jun 2026
            </p>
          </div>
          <div className="emphome_action">
            <span className="emphome_badge emphome_pending">Pending</span>
            <button className="emphome_open_btn">Open application</button>
          </div>
        </div>

        <div className="emphome_row">
          <div className="emphome_person">
            <h4 className="emphome_name">Emeka Nwosu</h4>
            <p className="emphome_role">Data Analyst · Applied 11 Jun 2026</p>
          </div>
          <div className="emphome_action">
            <span className="emphome_badge emphome_reviewed">Reviewed</span>
            <button className="emphome_open_btn">Open application</button>
          </div>
        </div>
      </article>
    </section>
  );
};

export default EmployerHome;
