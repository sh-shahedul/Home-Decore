import React from "react";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm">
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
            <li  className="hover:bg-violet-600  hover:text-white font-semibold rounded-sm border-2 border-violet-600 ">
              <NavLink to="/">Home</NavLink>
            </li>
            <li  className="hover:bg-violet-600 hover:text-white font-semibold rounded-sm border-2 border-violet-600 my-2 ">
              <NavLink to="/products">Products</NavLink>
            </li>
            <li  className="hover:bg-violet-600 hover:text-white font-semibold rounded-sm border-2 border-violet-600 ">
              <NavLink to="/wishlist">WishList</NavLink>
            </li>
          </ul>
        </div>
        <Link to="/" className=" text-xl md:text-2xl font-bold">
          HomeDecore
        </Link>
      </div>

      <div className="navbar-end">
        <ul className="menu menu-horizontal px-1 hidden lg:flex  m-2">
          <li className="hover:bg-violet-600   hover:text-white bg-violet-100 font-bold rounded-xl border-2 border-violet-600 ">
            <NavLink className={({ isActive }) =>
          isActive ? "bg-violet-600 text-base text-white" : "text-gray-700"
        } to="/">Home</NavLink>
          </li>
          <li className="hover:bg-violet-600 hover:text-white  bg-violet-100 font-bold rounded-xl border-2 border-violet-600 mx-2">
            <NavLink className={({ isActive }) =>
          isActive ? "bg-violet-600 text-base text-white" : "text-gray-700"
        } to="/products">Products</NavLink>
          </li>
          <li className="hover:bg-violet-600  hover:text-white bg-violet-100 font-bold rounded-xl border-2 border-violet-600 ">
            <NavLink className={({ isActive }) =>
          isActive ? "bg-violet-600 text-base text-white " : "text-gray-700"
        } to="/wishlist">WishList</NavLink>
          </li>
        </ul>

        <NavLink to='/products' className="btn bg-violet-600 text-base text-white">Visit Shop</NavLink>
      </div>
    </div>
  );
};

export default Navbar;
