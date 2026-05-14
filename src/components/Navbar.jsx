import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";


function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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
            ? "bg-gray-700 shadow-md text-white"
            : "bg-transparent text-white"
          : "bg-gray-700 shadow-md text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        
        {/* Logo */}
        <img
          onClick={() => navigate(`/`)}
          src="/pd_logo2.png"
          alt="Logo"
          className="h-10 cursor-pointer"
        />

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 font-semibold">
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

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-800 text-white px-6 pb-5">
          <ul className="flex flex-col gap-4 font-semibold">
            <li>
              <Link to="/" onClick={() => setMenuOpen(false)}>
                Home
              </Link>
            </li>

            <li>
              <Link to="/about" onClick={() => setMenuOpen(false)}>
                About
              </Link>
            </li>

            <li>
              <Link to="/services" onClick={() => setMenuOpen(false)}>
                Services
              </Link>
            </li>

            <li>
              <Link to="/blogs" onClick={() => setMenuOpen(false)}>
                Blogs
              </Link>
            </li>

            <li>
              <Link to="/why-us" onClick={() => setMenuOpen(false)}>
                Why Us
              </Link>
            </li>

            <li>
              <Link to="/contact-us" onClick={() => setMenuOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
