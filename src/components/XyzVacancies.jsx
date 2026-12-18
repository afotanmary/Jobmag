import React from "react";
import "./css/XyzVacancies.css";
import {
  IoArrowForwardSharp,
  IoLocationOutline,
  IoWalletOutline,
  IoCalendarOutline,
} from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const XyzVacancies = () => {
  const navigate = useNavigate();
  return (
    <section className="xyz_holder">
      <article className="xyz_head">
        <h2 className="xyz_head_title">Latest Job Vacancies</h2>
        <div className="xyz_view_all">
          <span className="xyz_view_all_text">View all</span>
          <IoArrowForwardSharp
            className="xyz_icon"
            style={{ fontSize: "22px", color: "black" }}
          />
        </div>
      </article>

      <article className="xyz_content">
        <div className="xyz_list">
          <div className="xyz_card">
            <h2 className="xyz_card_title">Digital Marketing Manager</h2>
            <p className="xyz_card_info">
              Zenith Media · Full-time · Verified employer
            </p>
            <div className="xyz_row">
              <IoLocationOutline
                className="xyz_icon"
                style={{ fontSize: "22px", color: "black" }}
              />
              <p className="xyz_row_text">Lagos, Nigeria</p>
            </div>
            <div className="xyz_row">
              <IoWalletOutline
                className="xyz_icon"
                style={{ fontSize: "22px", color: "black" }}
              />
              <p className="xyz_row_text">Salary: ₦300K – ₦350K/month</p>
            </div>
            <div className="xyz_row">
              <IoCalendarOutline
                className="xyz_icon"
                style={{ fontSize: "22px", color: "black" }}
              />
              <p className="xyz_row_text">Application deadline: Dec 30, 2026</p>
            </div>
            <p className="xyz_card_about">
              Lead digital campaigns across social media, search, content and
              paid advertising. Use performance data to reach the right
              audiences and grow Zenith Media's online presence.
            </p>
            <div className="xyz_btns">
              <button
                className="xyz_view_btn"
                onClick={() => navigate("/JobDetails")}
              >
                View Details
              </button>
              <button className="xyz_save_btn">Save Job</button>
            </div>
          </div>
        </div>

        <div className="xyz_side">
          <div className="xyz_alert">
            <h2 className="xyz_alert_title">Get Job Alerts</h2>
            <p className="xyz_alert_text">
              Receive relevant vacancies in your inbox.
            </p>
            <input
              className="xyz_alert_input"
              type="email"
              placeholder="Enter your email address"
            />
            <button className="xyz_alert_btn">Subscribe</button>
          </div>
        </div>
      </article>
    </section>
  );
};

export default XyzVacancies;
