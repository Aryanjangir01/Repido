import React from 'react';
import ReactDOM from 'react-dom/client';
import { Link, RouterProvider } from "react-router-dom";
import page from "./Router/index.jsx";


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={page} />
  </React.StrictMode>
);

