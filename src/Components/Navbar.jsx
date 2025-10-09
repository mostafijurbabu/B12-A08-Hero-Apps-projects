import React from "react";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/logo.png";
import gitImg from "../assets/git.png";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 max-w-[1280px] mx-auto">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/apps">Apps</NavLink>
            </li>
            <li>
              <NavLink to="/installation">Installation</NavLink>
            </li>
          </ul>
        </div>
        <Link
          to="/"
          className="text-blue-600 flex items-center gap-2 text-md font-bold"
        >
          <img className="h-[20px] w-[20px]" src={logo} alt="" /> HERO.IO
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="flex gap-3 px-1">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-blue-600 border-b-2 pb-1"
                  : "font-semibold hover:text-blue-600"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/apps"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-blue-600 border-b-2 pb-1"
                  : "font-semibold hover:text-blue-600"
              }
            >
              Apps
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/installation"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-blue-600 border-b-2 pb-1"
                  : "font-semibold hover:text-blue-600"
              }
            >
              Installation
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <a
          href="https://github.com/mostafijurbabu/B12-A08-Hero-Apps-projects"
          className="btn btn-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={gitImg} alt="GitHub" /> Contribute
        </a>
      </div>
    </div>
  );
};

export default Navbar;
