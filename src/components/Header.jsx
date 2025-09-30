import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (sectionId) => {
    if (location.pathname === "/") {
      // Already on home → just scroll
      if (sectionId) {
        const section = document.querySelector(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        // No section → scroll to top
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else {
      // Go to home and include hash (if any)
      navigate(sectionId ? `/${sectionId}` : "/");
    }
  };

  useEffect(() => {
    // After navigation, check for hash
    if (location.pathname === "/" && location.hash) {
      const section = document.querySelector(location.hash);
      if (section) {
        setTimeout(() => {
          section.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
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
        <button
          onClick={() => handleNavClick(null)}
          className={`text-2xl font-bold transition-colors duration-300 inline-flex cursor-pointer ${
            scrolled ? " text-red-700" : "text-white"
          } `}
        >
          <svg
            className="w-8 text-deep-purple-accent-400"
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

        <nav className="space-x-6 hidden md:flex">
          <button
            onClick={() => handleNavClick(null)}
            className={`transition-colors duration-300 px-4 py-3 font-semibold hover:bg-red-500 hover:text-white cursor-pointer ${
              scrolled ? " text-gray-700" : "text-white"
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick("#properties")}
            className={`transition-colors duration-300 px-4 py-3 font-semibold hover:bg-red-500 hover:text-white cursor-pointer ${
              scrolled ? " text-gray-700" : "text-white"
            }`}
          >
            Properties
          </button>
          <button
            onClick={() => handleNavClick("#about")}
            className={`transition-colors duration-300 px-4 py-3 font-semibold hover:bg-red-500 hover:text-white cursor-pointer ${
              scrolled ? " text-gray-700" : "text-white"
            }`}
          >
            About
          </button>
          <button
            onClick={() => handleNavClick("#contact")}
            className={`transition-colors duration-300 px-4 py-3 font-semibold hover:bg-red-500 hover:text-white cursor-pointer ${
              scrolled ? " text-gray-700" : "text-white"
            }`}
          >
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
}
