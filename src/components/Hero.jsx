import React from "react";
import "./css/Hero.css";

const Hero = () => {
  return (
    <section className="hero_holder">
      <article className="hero_wrapper">
        <div>
          <h1>Find Your Next</h1>
          <h1> Career Opportunity</h1>
          <p>Discover jobs that match your skills and career goals.</p>
        </div>
        <div className="image_holder">
          <img
            src="src/assets/cc4b9a45e52c6ad7ebdd9affae2a3aa7895c0d8a.jpg"
            alt=""
          />
        </div>
      </article>
      <article className="hero_up">
        <div className="job_filter">
          <p>Job title, skill or keyword</p>
        </div>
        <div className="job_filter1">
          <p>Location</p>
        </div>
        <div className="job_filter2">
          <p>Search Jobs</p>
        </div>
      </article>
    </section>
  );
};

export default Hero;
