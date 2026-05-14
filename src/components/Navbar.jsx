import React from "react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";


function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

const isHomePage = location.pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // 50px scroll ke baad change
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 
      ${
    isHomePage
      ? scrolled
        ? "bg-gray-600 shadow-md text-white"
        : "bg-transparent text-white"
      : "bg-gray-600 shadow-md text-white"
  }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center p-3">
        {/* Logo */}
        <img 
        onClick={()=> navigate(`/`)}
        src="/pd_logo2.png" alt="Bizupon Logo" className="h-10" />

        {/* Menu */}
        <ul className="flex gap-6 font-semibold">
          <li>
            <Link to="/" className="hover:text-green-400">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-green-400">
              About
            </Link>
          </li>
          <li>
            <Link to="/services" className="hover:text-green-400">
              Services
            </Link>
          </li>
          <li>
            <Link to="/blogs" className="hover:text-green-400">
              Blogs
            </Link>
          </li>
          <li>
            <Link to="/why-us" className="hover:text-green-400">
              Why Us
            </Link>
          </li>
          <li>
            <Link to="/contact-us" className="hover:text-green-400">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
