import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="min-h-16 w-full bg-orange-500 text-white items-center flex justify-between px-4 sm:px-6 md:px-10">
      <h1 className="text-lg sm:text-xl md:text-2xl font-bold">Build ProMax</h1>
      <div className="flex items-center gap-3 sm:gap-5 md:gap-8">
        <Link className="font-bold" to="/">
          Home
        </Link>
        <Link className="text-sm sm:text-base font-bold" to="/about">
          AboutUs
        </Link>
        <Link className="text-sm sm:text-base font-bold" to="/services">
          Services
        </Link>

        <Link className="text-sm sm:text-base font-bold" to="/contact">
          ContactUs
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
