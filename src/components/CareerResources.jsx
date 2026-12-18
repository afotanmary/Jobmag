import React from "react";
import "./css/CareerResources.css";
import { IoArrowForwardSharp } from "react-icons/io5";

const CareerResources = () => {
  return (
    <section className="career_holder">
      <article className="career_above">
        <p>Career Resources </p>
        <span className="seperate">
          View all{" "}
          <div>
            <IoArrowForwardSharp
              style={{ fontSize: "25px", color: "black", marginTop: "8px" }}
            />
          </div>
        </span>
      </article>
      <article className="career_card">
        <div className="job_prep">
          <h2>CV Writing Tips</h2>
          <p>Create a CV that highlights your skills and experience.</p>
          <span>
            Explore resources
            <>
              <IoArrowForwardSharp
                style={{ fontSize: "25px", color: "black" }}
              />
            </>
          </span>
        </div>
        <div className="job_prep">
          <h2>Interview Preparation</h2>
          <p>Prepare with confidence for your next interview.</p>
          <span>
            Explore resources
            <>
              <IoArrowForwardSharp
                style={{ fontSize: "25px", color: "black" }}
              />
            </>
          </span>
        </div>
        <div className="job_prep">
          <h2>Career Advice</h2>
          <p>Practical guidance for your next career move.</p>
          <span>
            Explore resources
            <>
              <IoArrowForwardSharp
                style={{ fontSize: "25px", color: "black" }}
              />
            </>
          </span>
        </div>
        <div className="job_prep">
          <h2>Salary Guides</h2>
          <p>Understand your value and plan your next step.</p>
          <span>
            Explore resources
            <>
              <IoArrowForwardSharp
                style={{ fontSize: "25px", color: "black", cursor: "pointer" }}
              />
            </>
          </span>
        </div>
      </article>
    </section>
  );
};

export default CareerResources;
