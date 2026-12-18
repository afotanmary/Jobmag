import React from "react";
import { Outlet } from "react-router-dom";

const LandingPage = () => {
  return (
    <section>
      <Outlet />
    </section>
  );
};

export default LandingPage;
