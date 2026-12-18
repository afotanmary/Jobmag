import React from "react";
import Hero from "../components/Hero";
import Filter from "../components/Filter";
import JobApplication from "../components/JobApplication";
import Footer from "../components/Footer";

const FindJobs = () => {
  return (
    <>
      <Hero />
      <Filter />
      <JobApplication />
      <Footer />
    </>
  );
};

export default FindJobs;
