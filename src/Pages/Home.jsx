import React from "react";
import Hero from "../components/Hero";
import CareerResources from "../components/CareerResources";
import XyzVacancies from "../components/XyzVacancies";
import ProductDesigner from "../components/ProductDesigner";
import ProductList from "../components/ProductList";
import GetAlerts from "../components/GetAlerts";
import Footer from "../components/Footer";
import WhiteSpace from "../components/WhiteSpace";
import JobDetails from "../components/JobDetails";
// import AboutPage from "../components/AboutPage";
const Home = () => {
  return (
    <>
      <Hero />
      <CareerResources />
      <WhiteSpace />
      <XyzVacancies />
      <ProductDesigner />
      <ProductList />
      <GetAlerts />
      <Footer />
      {/* <AboutPage /> */}
    </>
  );
};

export default Home;
