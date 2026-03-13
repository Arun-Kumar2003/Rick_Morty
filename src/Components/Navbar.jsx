import React from "react";
import { NavLink } from "react-router-dom";
import '../assets/Style/Navbar.css'

const Navbar = () => {
  return (
    <>
      <nav className="navbar">
        <h2>Rick & Morty</h2>
        <div className="nav-links">
          <NavLink to="/" >Home</NavLink>
          <NavLink to="/characters" >Characters</NavLink>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
