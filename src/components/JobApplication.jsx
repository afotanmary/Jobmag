import React, { useState } from "react";
import "./css/JobApplication.css";
import { IoArrowBack } from "react-icons/io5";
import SubmittedPopup from "./SubmittedPopup";
import Footer from "./Footer";

const JobApplication = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <>
      <section className="ja_holder">
        <div className="ja_back">
          <IoArrowBack style={{ fontSize: "26px" }} />
        </div>

        <div className="ja_titlebox">
          <h1>Digital Marketing Manager</h1>
          <h4>Zenith Media · Verified employer</h4>
          <div className="ja_meta">
            <span>Lagos</span>
            <span className="ja_line"></span>
            <span>₦300K – ₦350K/month</span>
            <span className="ja_line"></span>
            <span>Full-time</span>
            <span className="ja_line"></span>
            <span>Deadline: Dec 30, 2026</span>
          </div>
        </div>

        <div className="ja_body">
          <div className="ja_left">
            <div className="ja_intro">
              <p className="ja_small">ZENITH MEDIA / CAREERS</p>
              <h2>Digital Marketing Manager</h2>
              <p className="ja_grey">
                Lead digital growth. Build campaigns that make an impact.
              </p>
            </div>

            <div className="ja_formcard">
              <h3>Send Your Application</h3>
              <p className="ja_sub">
                Executive Assistant to the CEO at Bevelage Interior Designs
              </p>

              <div className="ja_field">
                <label>Full Name *</label>
                <input type="text" placeholder="Enter your full name" />
              </div>

              <div className="ja_field">
                <label>Email Address *</label>
                <input type="email" placeholder="Enter your email address" />
              </div>

              <div className="ja_field">
                <label>Phone Number *</label>
                <input type="text" placeholder="e.g. +234 801 234 5678" />
              </div>

              <div className="ja_field">
                <label>How many years of experience do you have? *</label>
                <select>
                  <option value="">Select years of experience</option>
                  <option>Less than 1 year</option>
                  <option>1 - 2 years</option>
                  <option>3 - 5 years</option>
                  <option>5+ years</option>
                </select>
              </div>

              <div className="ja_field">
                <label>Where do you live currently? *</label>
                <select>
                  <option value="">Select location</option>
                  <option>Lagos</option>
                  <option>Abuja</option>
                  <option>Port Harcourt</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="ja_field">
                <label>Your cover letter *</label>
                <textarea placeholder="Sell yourself here"></textarea>
              </div>

              <div className="ja_field">
                <label>CV attachment *</label>
                <div className="ja_upload">
                  <p>
                    Attach your CV (PDF or Word Document only. Max size: 2MB)
                  </p>
                  <input type="file" accept=".pdf,.doc,.docx" />
                </div>
              </div>

              <p className="ja_note">
                All fields marked * are required. Please complete them before
                submitting.
              </p>

              <div className="ja_btns">
                <button
                  className="ja_submit"
                  onClick={() => setShowPopup(true)}
                >
                  Submit Application
                </button>
                <button className="ja_cancel">Cancel</button>
              </div>
            </div>

            <div className="ja_divider"></div>
          </div>

          <div className="ja_about">
            <h3>About the Company</h3>
            <p>
              Zenith Media is a leading media organisation in Nigeria, committed
              to innovation and excellence.
            </p>
            <button className="ja_profile">View Company Profile</button>
          </div>
        </div>

        {showPopup && <SubmittedPopup closePopup={() => setShowPopup(false)} />}
      </section>
      <Footer />
    </>
  );
};

export default JobApplication;
