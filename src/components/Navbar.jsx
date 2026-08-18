import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="h-10 w-screen bg-orange-500 text-white items-center flex justify-between px-5">
      <h1 className="text-2xl font-bold">Build ProMax</h1>
      <div className="flex items-center gap-10">
        <Link className="font-bold" to="/">
          Home
        </Link>
        <Link className="font-bold" to="/about">
          AboutUs
        </Link>
        <Link className="font-bold" to="/services">
          Services
        </Link>

        <Link className="font-bold" to="/contact">
          ContactUs
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
