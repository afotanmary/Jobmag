import React from "react";
import "./css/GetAlerts.css";

const GetAlerts = () => {
  return (
    <section className="getalerts_holder">
      <div className="getalerts_card">
        <h4>Get Job Alerts</h4>
        <p>Receive relevant vacancies in your inbox.</p>
        <input type="email" placeholder="Enter your email address" />
        <button className="getalerts_btn">Subscribe</button>
      </div>

      <div className="getalerts_image">
        <img
          src="src/assets/e4c8eb63a439321b86a07c946aa5525353d5e0ce.jpg"
          alt=""
        />
      </div>
    </section>
  );
};

export default GetAlerts;
