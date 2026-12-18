import React from "react";
import "./css/Footer.css";
import { FaLinkedin, FaFacebook, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer_holder">
      <div className="footer_top">
        <div className="footer_brand">
          <h2>MyJobMag</h2>
          <p>Find. Apply. Grow.</p>
        </div>

        <div className="footer_column">
          <h4>Quick Links</h4>
          <p>Find Jobs</p>
          <p>Career Resources</p>
          <p>Companies</p>
        </div>

        <div className="footer_column">
          <h4>About Us</h4>
          <p>About MyJobMag</p>
          <p>Privacy Policy</p>
          <p>Terms & Conditions</p>
          <p>Contact Us</p>
        </div>

        <div className="footer_column">
          <h4>Employer</h4>
          <p>My Jobs</p>
          <p>Applicants</p>
          <p>Profile</p>
          <p>Contact Us</p>
        </div>

        <div className="footer_social">
          <h4>Stay Connected</h4>
          <div className="footer_icons">
            <FaLinkedin style={{ fontSize: "25px", color: "#0a66c2" }} />
            <FaXTwitter style={{ fontSize: "25px", color: "#000" }} />
            <FaFacebook style={{ fontSize: "25px", color: "#1877f2" }} />
            <FaYoutube style={{ fontSize: "25px", color: "#ff0000" }} />
          </div>
        </div>

        <div className="footer_newsletter">
          <h4>Subscribe to our Newsletter</h4>
          <div className="footer_form">
            <input type="email" placeholder="Enter your email address" />
            <button className="footer_btn">Subscribe</button>
          </div>
        </div>
      </div>

      <div className="footer_line"></div>

      <div className="footer_bottom">
        <p>© 2026 MYJOBMAG. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
