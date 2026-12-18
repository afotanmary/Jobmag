import React from "react";
import "./css/Header.css";
import "../index.css";
import { NavLink, Outlet } from "react-router-dom";
// import { IoIosNotificationsOutline } from "react-icons/io";

const Header = () => {
  return (
    <>
      <header>
        <div className="jobMag_Container">
          <p>MyJobMag</p>
        </div>
        <div className="home_Holder">
          <NavLink to="/Home" className="home">
            <p>Home</p>
          </NavLink>
          <NavLink to="/FindJobs" className="find-jobs">
            <p>Find Jobs</p>
          </NavLink>
          <NavLink to="/CareerResources" className="career-resources">
            <p>Career Resources</p>
          </NavLink>
          <NavLink to="/About Us" className="about-us">
            <p>About Us</p>
          </NavLink>
        </div>
        <article className="employee-holder">
          <img
            src="src/assets/Notification bell.svg"
            alt=""
            style={{ fontSize: "24px", marginRight: "20px" }}
          />
          <>
            <div className="employee-tag">
              <img
                src="src/assets/34e85f93d4092aaba7f57514c88d020b0f819e63.jpg"
                alt=""
              />
            </div>
            <div className="profile_tag">
              <NavLink to="/ProfilePage" className="ProfilePage">
                <p>Chidera Nnacheta</p>
              </NavLink>
              <small>job seeker</small>
            </div>
          </>
        </article>
      </header>

      <Outlet />
    </>
  );
};

export default Header;
