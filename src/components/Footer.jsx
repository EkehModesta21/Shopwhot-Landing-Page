import React from "react";
import logo from "../assets/Logo.svg";
import {
  FaInstagram,
  FaFacebook,
  FaXTwitter,
  FaLinkedin,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa6";

const SocialIcons = ({ icon: Icon }) => {
  return (
    <div className="p-3 bg-[#FAF6FF] rounded-4xl">
      <Icon size={24} className="text-[#7F23FF]" />
    </div>
  );
};

const icons = [
  {
    icon: FaInstagram,
  },
  {
    icon: FaFacebook,
  },
  {
    icon: FaXTwitter,
  },
];
const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="flex flex-col items-center gap-12 max-w-7xl mx-auto mt-20 py-16">
      {/* Top Section */}
      <div className="flex flex-col gap-8 justify-between items-center w-full max-w-7xl mx-auto pb-12 border-b border-[#D9DBDD] lg:flex-row ">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="Shopwhot Logo" />
          <span className="font-semibold text-xl">Shopwot</span>
        </div>
        {/* Nav links */}
        <div className="flex gap-8">
          <a
            href="#Features"
            className="font-semibold cursor-pointer hover:text-[#7F23FF]"
          >
            Features
          </a>
          <a
            href="#Features"
            className="font-semibold cursor-pointer hover:text-[#7F23FF]"
          >
            Features
          </a>
          <a
            href="#Features"
            className="font-semibold cursor-pointer hover:text-[#7F23FF]"
          >
            Features
          </a>
          <a
            href="#Features"
            className="font-semibold cursor-pointer hover:text-[#7F23FF]"
          >
            Features
          </a>
        </div>
        {/* Buttons */}
      </div>
      {/* Copyright Section */}
      <div className="flex flex-col gap-8  w-full justify-between items-center lg:flex-row">
        <div>
          <p>© {currentYear} Shopwhot. All rights reserved.</p>
        </div>
        <div className="flex gap-2 h-fit lg:gap-4">
          {icons.map((item, i) => (
            <SocialIcons key={i} {...item} />
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
