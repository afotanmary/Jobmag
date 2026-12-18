import React from "react";
import "./css/SubmittedPopup.css";
import { useNavigate } from "react-router-dom";
import { IoCheckmarkSharp } from "react-icons/io5";

const SubmittedPopup = ({ closePopup }) => {
  const navigate = useNavigate();

  return (
    <section className="sm_overlay">
      <div className="sm_box">
        <div className="sm_circle">
          <IoCheckmarkSharp style={{ fontSize: "70px", color: "white" }} />
        </div>

        <h2>Application Submitted!</h2>

        <div className="sm_text">
          <p>Your application has been successfully submitted.</p>
          <p>You will be notified via email about the next steps.</p>
        </div>

        <div className="sm_btns">
          <button
            className="sm_orange"
            onClick={() => {
              closePopup();
              navigate("/MyApplication");
            }}
          >
            View My Applications
          </button>
          <button
            className="sm_peach"
            onClick={() => {
              closePopup();
              navigate("/FindJobs");
            }}
          >
            Back to Jobs
          </button>
        </div>
      </div>
    </section>
  );
};

export default SubmittedPopup;
