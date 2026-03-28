import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import "./Main.css";


let Dashboard = () => {
  return (
    <>
      <header className="nave" >
        <h1>Viki Fashion</h1>
      </header>

     
         <div className="nav">
        <NavLink to="/men-product" >
          <img
            src="https://images.seeklogo.com/logo-png/25/2/men-only-restroom-sign-logo-png_seeklogo-254309.png"
            alt="Men"
            width="300"
          />
          
        </NavLink>

        <NavLink to="/women-product">
          <img
            src="https://images.seeklogo.com/logo-png/25/2/restroom-for-ladies-sign-logo-png_seeklogo-254316.png"
            alt="Women"
            width="300"
          />
         
        </NavLink>
      </div>

      <Outlet />

    </>
  );
};

export default Dashboard;