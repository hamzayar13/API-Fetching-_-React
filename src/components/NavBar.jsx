import React from "react";
import { NavLink } from "react-router-dom";
const NavBar = () => {
  return (
    <>
      <div className="container">
        <header className="d-flex justify-content-center py-3">
          <ul className="nav nav-pills">
            <li className="nav-item">
              <NavLink to={"/"} className="nav-link">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to={"/add"} className="nav-link">
                Add
              </NavLink>
            </li>
            <li className="nav-item">{/* <NavLink to={}></NavLink> */}</li>
            <li className="nav-item">
              <a href="#" className="nav-link">
                FAQs
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link">
                About
              </a>
            </li>
          </ul>
        </header>
      </div>
    </>
  );
};

export default NavBar;
