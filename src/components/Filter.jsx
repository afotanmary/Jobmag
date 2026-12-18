import React, { useState } from "react";
import "./css/Filter.css";
import {
  IoChevronDown,
  IoChevronUp,
  IoLocationOutline,
  IoWalletOutline,
  IoCalendarOutline,
} from "react-icons/io5";

const Filter = () => {
  const [openFilter, setOpenFilter] = useState("");
  const [location, setLocation] = useState("Select Location");
  const [salary, setSalary] = useState("Select Salary Range");
  const [category, setCategory] = useState("Select Categories");
  const [experience, setExperience] = useState("Select Experience Level");

  return (
    <section className="jobs_holder">
      <article className="filter_side">
        <h2>Filter Results</h2>

        <div className="filter_box">
          <p>Location</p>
          <div
            className="filter_select"
            onClick={() =>
              setOpenFilter(openFilter === "location" ? "" : "location")
            }
          >
            <span>{location}</span>
            {openFilter === "location" ? (
              <IoChevronUp style={{ fontSize: "18px", color: "black" }} />
            ) : (
              <IoChevronDown style={{ fontSize: "18px", color: "black" }} />
            )}
          </div>
          {openFilter === "location" && (
            <div className="filter_options">
              <div
                className="filter_option"
                onClick={() => {
                  setLocation("Borno");
                  setOpenFilter("");
                }}
              >
                Borno
              </div>
              <div
                className="filter_option"
                onClick={() => {
                  setLocation("Cross River");
                  setOpenFilter("");
                }}
              >
                Cross River
              </div>
              <div
                className="filter_option"
                onClick={() => {
                  setLocation("Delta");
                  setOpenFilter("");
                }}
              >
                Delta
              </div>
              <div
                className="filter_option"
                onClick={() => {
                  setLocation("Ebonyi");
                  setOpenFilter("");
                }}
              >
                Ebonyi
              </div>
              <div
                className="filter_option"
                onClick={() => {
                  setLocation("Edo");
                  setOpenFilter("");
                }}
              >
                Edo
              </div>
            </div>
          )}
        </div>

        <div className="filter_box">
          <p>Salary Range</p>
          <div
            className="filter_select"
            onClick={() =>
              setOpenFilter(openFilter === "salary" ? "" : "salary")
            }
          >
            <span>{salary}</span>
            {openFilter === "salary" ? (
              <IoChevronUp style={{ fontSize: "18px", color: "black" }} />
            ) : (
              <IoChevronDown style={{ fontSize: "18px", color: "black" }} />
            )}
          </div>
          {openFilter === "salary" && (
            <div className="filter_options">
              <div
                className="filter_option"
                onClick={() => {
                  setSalary("₦50K – ₦100K");
                  setOpenFilter("");
                }}
              >
                ₦50K – ₦100K
              </div>
              <div
                className="filter_option"
                onClick={() => {
                  setSalary("₦100K – ₦200K");
                  setOpenFilter("");
                }}
              >
                ₦100K – ₦200K
              </div>
              <div
                className="filter_option"
                onClick={() => {
                  setSalary("₦200K – ₦250K");
                  setOpenFilter("");
                }}
              >
                ₦200K – ₦250K
              </div>
            </div>
          )}
        </div>

        <div className="filter_box">
          <p>Job Category</p>
          <div
            className="filter_select"
            onClick={() =>
              setOpenFilter(openFilter === "category" ? "" : "category")
            }
          >
            <span>{category}</span>
            {openFilter === "category" ? (
              <IoChevronUp style={{ fontSize: "18px", color: "black" }} />
            ) : (
              <IoChevronDown style={{ fontSize: "18px", color: "black" }} />
            )}
          </div>
          {openFilter === "category" && (
            <div className="filter_options">
              <div
                className="filter_option"
                onClick={() => {
                  setCategory("Design");
                  setOpenFilter("");
                }}
              >
                Design
              </div>
              <div
                className="filter_option"
                onClick={() => {
                  setCategory("Engineering");
                  setOpenFilter("");
                }}
              >
                Engineering
              </div>
              <div
                className="filter_option"
                onClick={() => {
                  setCategory("Marketing");
                  setOpenFilter("");
                }}
              >
                Marketing
              </div>
            </div>
          )}
        </div>

        <div className="filter_box">
          <p>Experience Level</p>
          <div
            className="filter_select"
            onClick={() =>
              setOpenFilter(openFilter === "experience" ? "" : "experience")
            }
          >
            <span>{experience}</span>
            {openFilter === "experience" ? (
              <IoChevronUp style={{ fontSize: "18px", color: "black" }} />
            ) : (
              <IoChevronDown style={{ fontSize: "18px", color: "black" }} />
            )}
          </div>
          {openFilter === "experience" && (
            <div className="filter_options">
              <div
                className="filter_option"
                onClick={() => {
                  setExperience("Entry level");
                  setOpenFilter("");
                }}
              >
                Entry level
              </div>
              <div
                className="filter_option"
                onClick={() => {
                  setExperience("Mid level");
                  setOpenFilter("");
                }}
              >
                Mid level
              </div>
              <div
                className="filter_option"
                onClick={() => {
                  setExperience("Senior level");
                  setOpenFilter("");
                }}
              >
                Senior level
              </div>
              <div
                className="filter_option"
                onClick={() => {
                  setExperience("Manager");
                  setOpenFilter("");
                }}
              >
                Manager
              </div>
            </div>
          )}
        </div>

        <div className="filter_box">
          <p>Job Type</p>
          <div className="filter_checks">
            <label className="check_item">
              <input type="checkbox" />
              <span>Full-time</span>
            </label>
            <label className="check_item">
              <input type="checkbox" />
              <span>Part-time</span>
            </label>
            <label className="check_item">
              <input type="checkbox" />
              <span>Contract</span>
            </label>
            <label className="check_item">
              <input type="checkbox" />
              <span>Internship</span>
            </label>
          </div>
        </div>

        <div className="filter_box">
          <p>Work Arrangement</p>
          <div className="filter_checks">
            <label className="check_item">
              <input type="checkbox" />
              <span>Remote</span>
            </label>
            <label className="check_item">
              <input type="checkbox" />
              <span>Hybrid</span>
            </label>
            <label className="check_item">
              <input type="checkbox" />
              <span>On-site</span>
            </label>
          </div>
        </div>

        <div className="filter_buttons">
          <button className="apply_btn">Apply Filters</button>
          <button className="reset_btn">Reset</button>
        </div>
      </article>

      <article className="job_list">
        <div className="job_card">
          <h2>Product Designer</h2>
          <p className="job_info">FIN CO Company · Full-time · Hybrid</p>
          <div className="job_detail">
            <IoLocationOutline style={{ fontSize: "22px", color: "black" }} />
            <p>Lagos, Nigeria</p>
          </div>
          <div className="job_detail">
            <IoWalletOutline style={{ fontSize: "22px", color: "black" }} />
            <p>Salary: ₦200K – ₦250K/month</p>
          </div>
          <div className="job_detail">
            <IoCalendarOutline style={{ fontSize: "22px", color: "black" }} />
            <p>Application deadline: DEC 30 2026</p>
          </div>
          <p className="job_about">
            Help shape clear, accessible digital experiences. Collaborate with
            product and engineering teams to turn user needs into useful,
            thoughtful interfaces.
          </p>
          <div className="job_buttons">
            <button className="view_btn">View Details</button>
            <button className="save_btn">Save Job</button>
          </div>
        </div>

        <div className="job_card">
          <h2>Product Designer</h2>
          <p className="job_info">FIN CO Company · Full-time · Hybrid</p>
          <div className="job_detail">
            <IoLocationOutline style={{ fontSize: "22px", color: "black" }} />
            <p>Lagos, Nigeria</p>
          </div>
          <div className="job_detail">
            <IoWalletOutline style={{ fontSize: "22px", color: "black" }} />
            <p>Salary: ₦200K – ₦250K/month</p>
          </div>
          <div className="job_detail">
            <IoCalendarOutline style={{ fontSize: "22px", color: "black" }} />
            <p>Application deadline: DEC 30 2026</p>
          </div>
          <p className="job_about">
            Help shape clear, accessible digital experiences. Collaborate with
            product and engineering teams to turn user needs into useful,
            thoughtful interfaces.
          </p>
          <div className="job_buttons">
            <button className="view_btn">View Details</button>
            <button className="save_btn">Save Job</button>
          </div>
        </div>
        <div className="job_card">
          <h2>Product Designer</h2>
          <p className="job_info">FIN CO Company · Full-time · Hybrid</p>
          <div className="job_detail">
            <IoLocationOutline style={{ fontSize: "22px", color: "black" }} />
            <p>Lagos, Nigeria</p>
          </div>
          <div className="job_detail">
            <IoWalletOutline style={{ fontSize: "22px", color: "black" }} />
            <p>Salary: ₦200K – ₦250K/month</p>
          </div>
          <div className="job_detail">
            <IoCalendarOutline style={{ fontSize: "22px", color: "black" }} />
            <p>Application deadline: DEC 30 2026</p>
          </div>
          <p className="job_about">
            Help shape clear, accessible digital experiences. Collaborate with
            product and engineering teams to turn user needs into useful,
            thoughtful interfaces.
          </p>
          <div className="job_buttons">
            <button className="view_btn">View Details</button>
            <button className="save_btn">Save Job</button>
          </div>
        </div>
        <div className="job_card">
          <h2>Product Designer</h2>
          <p className="job_info">FIN CO Company · Full-time · Hybrid</p>
          <div className="job_detail">
            <IoLocationOutline style={{ fontSize: "22px", color: "black" }} />
            <p>Lagos, Nigeria</p>
          </div>
          <div className="job_detail">
            <IoWalletOutline style={{ fontSize: "22px", color: "black" }} />
            <p>Salary: ₦200K – ₦250K/month</p>
          </div>
          <div className="job_detail">
            <IoCalendarOutline style={{ fontSize: "22px", color: "black" }} />
            <p>Application deadline: DEC 30 2026</p>
          </div>
          <p className="job_about">
            Help shape clear, accessible digital experiences. Collaborate with
            product and engineering teams to turn user needs into useful,
            thoughtful interfaces.
          </p>
          <div className="job_buttons">
            <button className="view_btn">View Details</button>
            <button className="save_btn">Save Job</button>
          </div>
        </div>
      </article>
    </section>
  );
};

export default Filter;
