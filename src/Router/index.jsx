import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import Home from "../pages/Home";
import About from "../pages/About";
import Safety from "../pages/Safety";
import Careers from "../pages/Careers";
import Blog from "../pages/Blog";
import Press from "../pages/Press";
import Contact from "../pages/Contact";

const page = createBrowserRouter([
  {
    path: "/",
    element: <App/>,      
    children: [
      { index: true, element: <Home/> },  
      { path: "Home", element: <Home /> },
      { path: "About", element: <About /> },
      { path: "Safety", element: <Safety /> },
      { path: "Careers", element: <Careers /> },
      { path: "Blog", element: <Blog /> },
      { path: "Press", element: <Press /> },
      { path: "Contact", element: <Contact /> }
    ]
  }
]);

export default page;
