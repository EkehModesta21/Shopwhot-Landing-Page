import React from "react";
import logo from "../assets/Logo.svg";

const Navbar = () => {
  return (
    <nav className="">
      <div className="flex justify-between max-w-7xl mx-auto px-4 py-4 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="Shopwhot Logo" />
          <span className="font-semibold text-xl">Shopwot</span>
        </div>
        {/* Buttons */}
        <div className="flex gap-2 lg:gap-4">
          <button className="border border-solid border-[#D7BBFF] min-w-32 text-[#7F23FF] px-4 py-3 font-semibold rounded-4xl hidden lg:block">
            Log In
          </button>
          <button className="bg-[#7F23FF] text-white px-8 py-3 font-semibold rounded-4xl">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
