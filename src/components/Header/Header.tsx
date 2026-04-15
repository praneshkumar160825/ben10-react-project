import "./Header.css";
import type { JSX } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/logo.png";

function Header(): JSX.Element {
  return (
    <header className="ben10-header">

      <div className="container d-flex align-items-center justify-content-between">

        {/* LOGO */}
        <NavLink 
          to="/" 
          className="d-flex align-items-center text-decoration-none"
        >
          <img src={logo} alt="logo" className="logo-img me-2" />
          <span className="logo-text">BEN 10</span>
        </NavLink>

        {/* NAV */}
        <ul className="nav m-0">

          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink 
              to="/aliens" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Aliens
            </NavLink>
          </li>

          <li>
            <NavLink 
              to="/powers" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Powers
            </NavLink>
          </li>

          <li>
            <NavLink 
              to="/episodes" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Episodes
            </NavLink>
          </li>

          {/* 🔥 NEW BATTLE PAGE */}
          <li>
            <NavLink 
              to="/battle" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Battle ⚔️
            </NavLink>
          </li>

          <li>
            <NavLink 
              to="/about" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              About
            </NavLink>
          </li>

        </ul>

        {/* LOGIN BUTTON */}
        <div>
          <NavLink to="/login">
            <button className="btn btn-success btn-sm">
              Login
            </button>
          </NavLink>
        </div>

      </div>
    </header>
  );
}

export default Header;