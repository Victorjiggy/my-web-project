import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import image from "../assets/ChatGPT Image Aug 27, 2025, 02_56_39 AM.png";
import { FaSearch, FaBars, FaTimes, FaChevronDown } from "react-icons/fa";

const brands = [
  { name: "Midea", link: "/midea" },
  { name: "Bruhm", link: "/bruhm" },
  { name: "Panasonic", link: "/pana" },
  { name: "Royal", link: "/royal" },
  { name: "Kenstar", link: "/kenstar" },
  { name: "AEON", link: "/brands/aeon" },
  { name: "Other Brands", link: "/other" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  const [mobileBrandsOpen, setMobileBrandsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  const activeClass =
    "bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent";
  const inactiveClass = "text-gray-700 font-medium hover:text-blue-600";

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim() !== "") {
      navigate(`/shop?search=${encodeURIComponent(searchTerm)}`);
      setMenuOpen(false);
    }
  };

  return (
    <nav className="backdrop-blur-sm sticky top-0 z-50">
      <div className="container pr-6 flex items-center justify-between h-24">
        {/* Logo */}
        <NavLink to="/" className="text-2xl font-bold text-blue-600">
          <img src={image} alt="Logo" className="w-40 h-20" />
        </NavLink>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-6 text-gray-700">
          <NavLink to="/" className={({ isActive }) => (isActive ? activeClass : inactiveClass)}>Home</NavLink>
          <NavLink to="/shop" className={({ isActive }) => (isActive ? activeClass : inactiveClass)}>Shop</NavLink>

          {/* Desktop Brands Dropdown */}
          <div
            className="relative group"
            onMouseEnter={() => setBrandsOpen(true)}
            onMouseLeave={() => setBrandsOpen(false)}
          >
            <span className={`${inactiveClass} flex items-center gap-1 cursor-pointer`}>
              Brands <FaChevronDown className="text-sm" />
            </span>

            <div
              className={`absolute left-1/2 -translate-x-1/2 top-full mt-4 w-[90vw] p-6 ml-10 bg-blue-100 rounded-2xl shadow-2xl transition-all duration-300 origin-top ${
                brandsOpen ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"
              }`}
              style={{ perspective: "1200px" }}
            >
              <div className="flex gap-3 flex-wrap">
                {brands.map((brand) => (
                  <NavLink key={brand.name} to={brand.link} className="group">
                    <div className="relative p-6 rounded-2xl bg-white shadow-xl transform transition-all duration-300 hover:-translate-y-3 hover:rotate-x-6 hover:rotate-y-6" style={{ transformStyle: "preserve-3d" }}>
                      <h3 className="text-lg bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">{brand.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">Explore products</p>
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-400/30 via-purple-400/20 to-pink-400/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
                    </div>
                  </NavLink>
                ))}
              </div>
            </div>
          </div>

          <NavLink to="/about" className={({ isActive }) => (isActive ? activeClass : inactiveClass)}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? activeClass : inactiveClass)}>Contact</NavLink>
        </div>

        {/* Search & Hamburger */}
        <div className="flex items-center gap-4 md:gap-6 w-full md:w-auto">
          {/* Desktop Search */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 w-full max-w-xs">
            <FaSearch className="text-gray-500" />
            <input
              type="text"
              placeholder="Search for products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="ml-3 bg-transparent outline-none flex-1 text-sm"
            />
          </form>

          {/* Hamburger */}
          <button className="md:hidden ml-[90%] text-gray-700 text-2xl focus:outline-none" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes className="hover:text-red-700" /> : <FaBars className="hover:text-blue-700" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="block bg-white px-6 pb-4 md:hidden">
          <div className="flex flex-col space-y-4">
            <NavLink to="/" className={({ isActive }) => (isActive ? activeClass : inactiveClass)} onClick={() => setMenuOpen(false)}>Home</NavLink>
            <NavLink to="/shop" className={({ isActive }) => (isActive ? activeClass : inactiveClass)} onClick={() => setMenuOpen(false)}>Shop</NavLink>

            {/* Mobile Brands Dropdown */}
            <div className="flex flex-col">
              <button className="flex items-center justify-between text-gray-700 font-medium hover:text-blue-600" onClick={() => setMobileBrandsOpen(!mobileBrandsOpen)}>
                Brands <FaChevronDown className={`ml-1 transition-transform ${mobileBrandsOpen ? "rotate-180" : ""}`} />
              </button>
              {mobileBrandsOpen && (
                <div className="flex flex-col mt-2 ml-4 space-y-1">
                  {brands.map((brand) => (
                    <NavLink key={brand.name} to={brand.link} className="block text-gray-700 hover:text-blue-600" onClick={() => setMenuOpen(false)}>
                      {brand.name}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/about" className={({ isActive }) => (isActive ? activeClass : inactiveClass)} onClick={() => setMenuOpen(false)}>About</NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? activeClass : inactiveClass)} onClick={() => setMenuOpen(false)}>Contact</NavLink>
          </div>

          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="flex items-center bg-gray-100 rounded-full px-4 py-2 mt-4 w-full">
            <FaSearch className="text-gray-500" />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="ml-3 bg-transparent outline-none flex-1 text-sm w-full"
            />
          </form>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
