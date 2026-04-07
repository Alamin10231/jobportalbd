import { createBrowserRouter } from "react-router-dom";



import { Home } from "../pages/Home/Home";
import { Mainlayout } from "../components/layout/Mainlayout";
// import { MainLayout } from "../components/layout/Mainlayout";
// import { MainLayout } from "../components/layout/MainLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    children: [
      { path: "/", element: <Home /> },
    //   { path: "/jobs", element: <JobsList /> },
    //   { path: "/job/:id", element: <JobDetails /> },
    //   { path: "/apply/:id", element: <ApplyPage /> },
    ],
  },
]);