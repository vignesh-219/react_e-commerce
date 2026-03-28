
import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./Dashboard";
import Mproduct from "./pages/Mproduct";
import Wproduct from "./pages/Wproduct";
import AddToCart from "./pages/AddToCart";

let App = () => {

  let router = createBrowserRouter([
    {
      path: "/",
      element: <Dashboard />
    },
    {
      path: "/men-product",
      element: <Mproduct />
    },
    {
      path: "/women-product",
      element: <Wproduct />
    },
    {
      path: "/cart",
      element: <AddToCart />
    }
  ]);

  return <RouterProvider router={router} />;
};

export default App;