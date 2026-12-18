import React from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Header from "./components/Header";
import Home from "./Pages/Home";
import FindJobs from "./Pages/FindJobs";
import JobDetails from "./components/JobDetails";
import CareerResources from "./Pages/CareerResources";
import ProfilePage from "./Pages/ProfilePage";
import JobApplication from "./components/JobApplication";
import MyApplications from "./components/MyApplication";
import AboutUs from "./Pages/AboutUs";
import EmployerHeader from "./employer/components/EmployerHeader";
import EmployerHome from "./employer/Pages/EmployerHome";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        element: <Header />,
        children: [
          { index: true, element: <Home /> },
          { path: "/Home", element: <Home /> },
          { path: "/FindJobs", element: <FindJobs /> },
          { path: "/JobDetails", element: <JobDetails /> },
          { path: "/JobApplication", element: <JobApplication /> },
          { path: "/MyApplication", element: <MyApplications /> },
          { path: "/CareerResources", element: <CareerResources /> },
          { path: "/ProfilePage", element: <ProfilePage /> },
          { path: "/AboutUs", element: <AboutUs /> },
        ],
      },
      {
        element: <EmployerHeader />,
        children: [{ path: "/EmployerHome", element: <EmployerHome /> }],
      },
    ],
  },
]);

export default router;
