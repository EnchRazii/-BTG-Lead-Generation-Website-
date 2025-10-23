import React, { useState } from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaTwitter,
  FaTimes,
} from "react-icons/fa";
import { FaChevronDown, FaBars } from "react-icons/fa6"; // moved FaTimes to fa package

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav
      style={{ background: "#174ea6" }}
      className="relative shadow-md fixed w-full top-0 left-0 z-50"
    >
      <div className="relative container mx-auto flex justify-between items-center py-4 px-4 md:px-6 z-10">
        {/* Logo */}
        <h1 className="text-xl md:text-2xl font-bold text-white md:ml-20">
          MyWebsite
        </h1>

        {/* Hamburger Menu Button (Mobile) */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden text-white text-2xl focus:outline-none"
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex space-x-8 relative">
          <li>
            <span className="text-white font-medium cursor-pointer hover:text-yellow-400 transition-colors">
              Home
            </span>
          </li>
          <li>
            <span className="text-white font-medium cursor-pointer hover:text-yellow-400 transition-colors">
              About
            </span>
          </li>

          {/* Dropdown Services */}
          <li className="relative">
            <button
              onClick={() => toggleDropdown("services")}
              className="flex items-center gap-1 text-white font-medium cursor-pointer focus:outline-none hover:text-yellow-400 transition-colors"
            >
              Services
              <FaChevronDown
                className={`transition-transform duration-300 ${
                  openDropdown === "services" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openDropdown === "services" && (
              <ul className="absolute top-full left-0 mt-5 w-64 bg-white shadow-lg rounded-md py-2 z-50 animate-slideUp">
                <li className="px-4 py-2 hover:bg-yellow-300 hover:text-black cursor-pointer font-semibold text-gray-800 transition-colors">
                  Auto Insurance
                </li>
                <li className="px-4 py-2 hover:bg-yellow-300 hover:text-black cursor-pointer font-semibold text-gray-800 transition-colors">
                  Health Insurance
                </li>
                <li className="px-4 py-2 hover:bg-yellow-300 hover:text-black cursor-pointer font-semibold text-gray-800 transition-colors">
                  Family Insurance
                </li>
              </ul>
            )}
          </li>

          <li>
            <span className="text-white font-medium cursor-pointer hover:text-yellow-400 transition-colors">
              Contact
            </span>
          </li>
        </ul>

        {/* Desktop Social Icons */}
        <div className="hidden md:flex space-x-4 text-white text-lg mr-20">
          <a
            href="#"
            className="bg-white text-black rounded-full p-2 hover:bg-pink-300 hover:text-white"
          >
            <FaFacebookF />
          </a>
          <a
            href="#"
            className="bg-white text-black rounded-full p-2 hover:bg-pink-300 hover:text-white"
          >
            <FaTwitter />
          </a>
          <a
            href="#"
            className="bg-white text-black rounded-full p-2 hover:bg-pink-300 hover:text-white"
          >
            <FaLinkedinIn />
          </a>
          <a
            href="#"
            className="bg-white text-black rounded-full p-2 hover:bg-pink-300 hover:text-white"
          >
            <FaInstagram />
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg animate-slideDown">
          <ul className="py-4">
            <li className="px-6 py-3 hover:bg-gray-100 cursor-pointer">
              <span className="text-gray-800 font-medium">Home</span>
            </li>
            <li className="px-6 py-3 hover:bg-gray-100 cursor-pointer">
              <span className="text-gray-800 font-medium">About</span>
            </li>

            {/* Mobile Services Dropdown */}
            <li>
              <button
                onClick={() => toggleDropdown("services")}
                className="w-full text-left px-6 py-3 hover:bg-gray-100 flex items-center justify-between text-gray-800 font-medium focus:outline-none"
              >
                Services
                <FaChevronDown
                  className={`transition-transform duration-300 ${
                    openDropdown === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown === "services" && (
                <ul className="bg-gray-50 animate-slideDown">
                  <li className="px-8 py-2 hover:bg-yellow-300 cursor-pointer text-gray-700">
                    Auto Insurance
                  </li>
                  <li className="px-8 py-2 hover:bg-yellow-300 cursor-pointer text-gray-700">
                    Health Insurance
                  </li>
                  <li className="px-8 py-2 hover:bg-yellow-300 cursor-pointer text-gray-700">
                    Family Insurance
                  </li>
                </ul>
              )}
            </li>

            <li className="px-6 py-3 hover:bg-gray-100 cursor-pointer">
              <span className="text-gray-800 font-medium">Contact</span>
            </li>
          </ul>

          {/* Mobile Social Icons */}
          <div className="flex justify-center space-x-4 text-lg pb-4 border-t border-gray-200 pt-4">
            <a
              href="#"
              className="bg-blue-600 text-white rounded-full p-2 hover:bg-pink-300"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="bg-blue-600 text-white rounded-full p-2 hover:bg-pink-300"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="bg-blue-600 text-white rounded-full p-2 hover:bg-pink-300"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="#"
              className="bg-blue-600 text-white rounded-full p-2 hover:bg-pink-300"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      )}

      {/* Animations */}
      <style>{`
        @keyframes slideUp {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-slideUp {
          animation: slideUp 0.28s cubic-bezier(0.4,0,0.2,1);
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
