import React from "react";
import "./css/ProductList.css";
import { GrLocation } from "react-icons/gr";
import { TbWallet } from "react-icons/tb";
import { MdCalendarMonth } from "react-icons/md";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";

const ProductList = () => {
  return (
    <section className="listing_holder">
      <div className="list_left">
        <div className="list_card">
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
          <div className="list_btn_holder">
            <button className="list_btn1">View Details</button>
            <button className="list_btn2">Save Job</button>
          </div>
        </div>

        <div className="list_card">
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
          <div className="list_btn_holder">
            <button className="list_btn1">View Details</button>
            <button className="list_btn2">Save Job</button>
          </div>
        </div>

        <div className="list_card">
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
          <div className="list_btn_holder">
            <button className="list_btn1">View Details</button>
            <button className="list_btn2">Save Job</button>
          </div>
        </div>

        <div className="list_card">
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
          <div className="list_btn_holder">
            <button className="list_btn1">View Details</button>
            <button className="list_btn2">Save Job</button>
          </div>
        </div>
      </div>

      <div className="list_orange">
        <h2>ADS</h2>
      </div>
    </section>
  );
};

export default ProductList;
