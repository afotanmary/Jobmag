import React from "react";
import "./css/JobDetails.css";
import { IoArrowBack } from "react-icons/io5";
import Footer from "./Footer";
import WhiteSpace from "./WhiteSpace";
import JobApplication from "./JobApplication";
import { useNavigate } from "react-router-dom";

const JobDetails = () => {
  const navigate = useNavigate();
  return (
    <section className="jobd_holder">
      <div className="jobd_back">
        <IoArrowBack style={{ fontSize: "20px" }} />
        <p>Back</p>
      </div>

      <div className="jobd_top">
        <div className="jobd_titlebox">
          <h1>Digital Marketing Manager</h1>
          <h4>Zenith Media · Verified employer</h4>
          <div className="jobd_meta">
            <span>Lagos</span>
            <span>₦300K – ₦350K/month</span>
            <span>Full-time</span>
            <span>Deadline: Dec 30, 2026</span>
          </div>
        </div>

        <div className="jobd_topbtns">
          <button className="jobd_save">Save Job</button>
          <button className="jobd_apply">Apply Now</button>
        </div>
      </div>

      <div className="jobd_tabs">
        <button className="jobd_tab jobd_tab_active">Job Overview</button>
        <button className="jobd_tab">Responsibilities</button>
        <button className="jobd_tab">Requirements</button>
      </div>

      <div className="jobd_body">
        <div className="jobd_main">
          <div className="jobd_intro">
            <p className="jobd_small">ZENITH MEDIA / CAREERS</p>
            <h2>Digital Marketing Manager</h2>
            <p>Lead digital growth. Build campaigns that make an impact.</p>
          </div>

          <div className="jobd_overview">
            <h3>Job Overview</h3>
            <p>
              Zenith Media is seeking a creative, data-driven Digital Marketing
              Manager to lead its digital marketing activities and strengthen
              its online presence. The role is responsible for turning business
              objectives into integrated campaigns that build brand awareness,
              engage the right audiences and generate measurable results.
            </p>
            <p>
              The successful candidate will own campaign strategy and execution
              across social media, search, content and paid advertising. You
              will be expected to use audience insights and performance data to
              optimise campaigns, manage budgets responsibly and work closely
              with creative and sales teams to support business growth.
            </p>
          </div>

          <div className="jobd_howto">
            <h3>How to Apply</h3>
            <p>
              Interested candidates should submit an updated CV and a cover
              letter highlighting their qualifications, relevant digital
              marketing experience and campaign achievements.
            </p>
            <div className="jobd_howbtns">
              <button
                className="xyz_view_btn"
                onClick={() => navigate("/JobApplication")}
              >
                Apply Now
              </button>
              <button className="jobd_save">Save Job</button>
            </div>
          </div>
        </div>

        <div className="jobd_about">
          <h3>About the Company</h3>
          <p>
            Zenith Media is a leading media organisation in Nigeria, committed
            to innovation and excellence.
          </p>

          <button>View Company Profile</button>
        </div>
      </div>
      <WhiteSpace />
      <Footer />
    </section>
  );
};

export default JobDetails;
