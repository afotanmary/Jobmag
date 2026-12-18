import React from "react";
import "../css/EmployerHeader.css";
import { NavLink, Outlet } from "react-router-dom";

const EmployerHeader = () => {
  return (
    <>
      <header className="emph_holder">
        <div className="emph_brand">
          <p className="emph_brand_text">MyJobMag</p>
        </div>

        <div className="emph_links">
          <NavLink to="/EmployerHome" className="emph_link">
            <p className="emph_link_text">Dashboard</p>
          </NavLink>
          <NavLink to="/MyJobs" className="emph_link">
            <p className="emph_link_text">My jobs</p>
          </NavLink>
          <NavLink to="/PostJob" className="emph_link">
            <p className="emph_link_text">Post a job</p>
          </NavLink>
          <NavLink to="/Applicants" className="emph_link">
            <p className="emph_link_text">Applicants</p>
          </NavLink>
          <NavLink to="/About Us" className="emph_link">
            <p className="emph_link_text">About us</p>
          </NavLink>
        </div>

        <article className="emph_company">
          <img
            className="emph_bell"
            src="src/assets/Notification bell.svg"
            alt=""
          />
          <img className="emph_logo" src="src/assets/company-logo.png" alt="" />
          <div className="emph_company_text">
            <p className="emph_company_name">Kora Technologies</p>
            <small className="emph_company_type">fin tech company</small>
          </div>
        </article>
      </header>

      <Outlet />
    </>
  );
};

export default EmployerHeader;
