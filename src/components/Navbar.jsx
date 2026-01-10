import { useState } from "react";
import { FaBars, FaTimes, FaHome, FaServicestack, FaInfoCircle, FaPhoneAlt } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Fixed Smooth Scroll Function (Using the working Footer logic)
  const handleScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    
    if (element) {
      // This method works best with your current CSS configuration
      element.scrollIntoView({ behavior: "smooth", block: "start", inline: "nearest" });
    } else {
      console.error(`Element with id "${id}" not found.`);
    }
    setIsOpen(false); 
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start", inline: "nearest" });
      }
    }, 10);
  };

  return (
    <>
      <nav className="navbar">
        <div className="logo" onClick={(e) => handleScroll(e, "home")}>
          <img src="/logo.png" alt="Logo" className="navbar-logo-img" />
          <span>INSPIRE</span>
        </div>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={isOpen ? "nav-links active" : "nav-links"}>
          <li>
            <a href="#home" onClick={(e) => handleScroll(e, "home")}>
              <FaHome className="nav-icon" /> Home
            </a>
          </li>
          <li>
            <a href="#services" onClick={(e) => handleScroll(e, "services")}>
              <FaServicestack className="nav-icon" /> Services
            </a>
          </li>
          <li>
            <a href="#about" onClick={(e) => handleScroll(e, "about")}>
              <FaInfoCircle className="nav-icon" /> About
            </a>
          </li>
          <li>
            <a href="#contact" onClick={(e) => handleScroll(e, "contact")}>
              <FaPhoneAlt className="nav-icon" /> Contact
            </a>
          </li>
        </ul>
      </nav>
      {isOpen && <div className="nav-overlay" onClick={toggleMenu}></div>}
    </>
  );
}

export default Navbar;