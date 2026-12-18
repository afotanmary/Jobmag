import React from "react";
import "./css/ProductDesigner.css";
import { GrLocation } from "react-icons/gr";
import { TbWallet } from "react-icons/tb";
import { MdCalendarMonth } from "react-icons/md";

const ProductDesigner = () => {
  return (
    <section className="designer_holder">
      <div className="designer_left">
        <div className="designer_card">
          <h4>Product Designer</h4>
          <p>FIN CO Company · Full-time · Hybrid</p>
          <span>
            <GrLocation style={{ fontSize: "25px" }} />
            Lagos, Nigeria
          </span>
          <span>
            <TbWallet style={{ fontSize: "25px" }} />
            Salary: ₦200K – ₦250K/month
          </span>
          <span>
            <MdCalendarMonth style={{ fontSize: "25px" }} />
            Application deadline: Dec 30, 2026
          </span>
          <p>
            Help shape clear, accessible digital experiences. Collaborate with
            product and engineering teams to turn user needs into useful,
            thoughtful interfaces.
          </p>
          <div className="designer_btn_holder">
            <button className="designer_btn1">View Details</button>
            <button className="designer_btn2">Save Job</button>
          </div>
        </div>

        <div className="designer_card designer_card_dark">
          <h4>Product Designer</h4>
          <p>FIN CO Company · Full-time · Hybrid</p>
          <span>
            <GrLocation style={{ fontSize: "25px" }} />
            Lagos, Nigeria
          </span>
          <span>
            <TbWallet style={{ fontSize: "25px" }} />
            Salary: ₦200K – ₦250K/month
          </span>
          <span>
            <MdCalendarMonth style={{ fontSize: "25px" }} />
            Application deadline: Dec 30, 2026
          </span>
          <p>
            Help shape clear, accessible digital experiences. Collaborate with
            product and engineering teams to turn user needs into useful,
            thoughtful interfaces.
          </p>
          <div className="designer_btn_holder">
            <button className="designer_btn1">View Details</button>
            <button className="designer_btn2">Save Job</button>
          </div>
        </div>
      </div>

      <div className="designer_right">
        <div className="newsletter_box">
          <h4>News Letter</h4>
          <div className="newsletter_text">
            <p>Subscribe for daily news</p>
            <p>letter, for conventions and</p>
            <p>events</p>
          </div>
          <input type="email" placeholder="Enter your email address" />
          <button className="newsletter_btn">Subscribe</button>
        </div>

        <div className="ad_box">
          <h4>Want To Post An </h4>
          <h4>Ad?</h4>
          <p>Contact Us</p>
          <input type="email" placeholder="Enter your email address" />
          <textarea placeholder="Enter your message"></textarea>
          <button className="send_btn">Send</button>
        </div>
      </div>
    </section>
  );
};

export default ProductDesigner;
