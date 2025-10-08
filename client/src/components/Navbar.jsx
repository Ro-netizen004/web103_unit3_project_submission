import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#006747]/95 backdrop-blur-md text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo / Title */}
        <div
          onClick={() => handleScroll("hero")}
          className="text-2xl font-bold tracking-tight cursor-pointer flex items-center gap-2"
        >

          <span className="text-[#FFD200]">CampusSpots</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-lg">
          <button
            onClick={() => handleScroll("spots")}
            className="hover:text-[#FFD200] transition"
          >
            Spots
          </button>
          <button
            onClick={() => handleScroll("map")}
            className="hover:text-[#FFD200] transition"
          >
            Map
          </button>
          <button
            onClick={() => handleScroll("about")}
            className="hover:text-[#FFD200] transition"
          >
            About
          </button>
          <button
            onClick={() => handleScroll("contact")}
            className="bg-[#FFD200] text-[#006747] font-semibold px-4 py-2 rounded-lg hover:bg-yellow-400 transition"
          >
            Add a Spot
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={toggleMenu} className="md:hidden">
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center gap-6 bg-[#004C33] py-6 text-lg">
          <button
            onClick={() => handleScroll("spots")}
            className="hover:text-[#FFD200] transition"
          >
            Spots
          </button>
          <button
            onClick={() => handleScroll("map")}
            className="hover:text-[#FFD200] transition"
          >
            Map
          </button>
          <button
            onClick={() => handleScroll("about")}
            className="hover:text-[#FFD200] transition"
          >
            About
          </button>
          <button
            onClick={() => handleScroll("contact")}
            className="bg-[#FFD200] text-[#006747] font-semibold px-6 py-2 rounded-lg hover:bg-yellow-400 transition"
          >
            Add a Spot
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
