import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react"; // lightweight icon package

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (sectionId) => {
    setMenuOpen(false); // close menu on link click

    if (location.pathname === "/") {
      if (sectionId) {
        const section = document.querySelector(sectionId);
        if (section) section.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else {
      navigate(sectionId ? `/${sectionId}` : "/");
    }
  };

  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const section = document.querySelector(location.hash);
      if (section) {
        setTimeout(() => section.scrollIntoView({ behavior: "smooth" }), 100);
      }
    }
  }, [location]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed w-full top-0 z-50 shadow-md transition-colors duration-300 ${
        scrolled ? "bg-white" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <button
          onClick={() => handleNavClick(null)}
          className={`text-2xl font-bold transition-colors duration-300 inline-flex items-center cursor-pointer ${
            scrolled ? "text-red-700" : "text-white"
          }`}
        >
          <svg
            className="w-8 text-current"
            viewBox="0 0 24 24"
            strokeLinejoin="round"
            strokeWidth="2"
            strokeLinecap="round"
            strokeMiterlimit="10"
            stroke="currentColor"
            fill="none"
          >
            <rect x="3" y="1" width="7" height="12"></rect>
            <rect x="3" y="17" width="7" height="6"></rect>
            <rect x="14" y="1" width="7" height="6"></rect>
            <rect x="14" y="11" width="7" height="12"></rect>
          </svg>
          <span className="pl-1">DreamHomes</span>
        </button>

        {/* Desktop Navigation */}
        <nav className="space-x-6 hidden md:flex">
          {[
            { name: "Home", id: null },
            { name: "Properties", id: "#properties" },
            { name: "About", id: "#about" },
            { name: "Contact", id: "#contact" },
          ].map((item) => (
            <button
              key={item.name}
              onClick={() => handleNavClick(item.id)}
              className={`transition-colors duration-300 px-4 py-3 font-semibold hover:bg-red-500 hover:text-white cursor-pointer ${
                scrolled ? "text-gray-700" : "text-white"
              }`}
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          className={`md:hidden focus:outline-none ${
            scrolled ? "text-gray-700" : "text-white"
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div
          className={`md:hidden bg-white shadow-lg transition-all duration-300 ${
            scrolled ? "text-gray-700" : "text-gray-800"
          }`}
        >
          <nav className="flex flex-col space-y-2 py-4 px-6">
            {[
              { name: "Home", id: null },
              { name: "Properties", id: "#properties" },
              { name: "About", id: "#about" },
              { name: "Contact", id: "#contact" },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.id)}
                className="text-left text-lg font-semibold py-2 border-b border-gray-200 hover:text-red-600"
              >
                {item.name}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
