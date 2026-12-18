import React from "react";
import "./css/ResourcesPage.css";
import { IoArrowForwardSharp } from "react-icons/io5";

const ResourcesPage = () => {
  return (
    <section className="resx_holder">
      <div className="resx_search">
        <h1>Career Resources</h1>
        <p>Build your skills and grow your career.</p>
        <label>Search resources</label>
        <div className="resx_row">
          <input
            type="text"
            placeholder="Search CV tips, interview advice and more"
          />
          <button>Search</button>
        </div>
      </div>

      <div className="resx_cards">
        <div className="resx_card">
          <h3>CV Writing Tips</h3>
          <p>Create a CV that highlights your skills and experience.</p>
          <span>
            Explore resources
            <IoArrowForwardSharp style={{ fontSize: "20px", color: "black" }} />
          </span>
        </div>

        <div className="resx_card">
          <h3>Interview Preparation</h3>
          <p>Prepare with confidence for your next interview.</p>
          <span>
            Explore resources
            <IoArrowForwardSharp style={{ fontSize: "20px", color: "black" }} />
          </span>
        </div>

        <div className="resx_card">
          <h3>Career Advice</h3>
          <p>Practical guidance for your next career move.</p>
          <span>
            Explore resources
            <IoArrowForwardSharp style={{ fontSize: "20px", color: "black" }} />
          </span>
        </div>

        <div className="resx_card">
          <h3>Salary Guides</h3>
          <p>Understand your value and plan your next step.</p>
          <span>
            Explore resources
            <IoArrowForwardSharp style={{ fontSize: "20px", color: "black" }} />
          </span>
        </div>
      </div>

      <h3 className="resx_title">Featured Resources</h3>

      <div className="resx_articles">
        <div className="resx_article">
          <h4>How to write a CV that stands out</h4>
          <span>
            Read article
            <IoArrowForwardSharp style={{ fontSize: "20px", color: "black" }} />
          </span>
        </div>

        <div className="resx_article">
          <div>
            <h4>Prepare for common interview </h4>
            <h4>questions</h4>
          </div>
          <span>
            Read article
            <IoArrowForwardSharp style={{ fontSize: "20px", color: "black" }} />
          </span>
        </div>

        <div className="resx_article">
          <h4>Plan your next career move</h4>
          <span>
            Read article
            <IoArrowForwardSharp style={{ fontSize: "20px", color: "black" }} />
          </span>
        </div>
      </div>
    </section>
  );
};

export default ResourcesPage;
