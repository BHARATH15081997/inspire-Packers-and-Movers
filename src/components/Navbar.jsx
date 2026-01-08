import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa"; 
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav className="navbar">
        {/* LOGO SECTION */}
       <div className="logo" onClick={() => window.location.href = "#home"}>
          <img src="/logo.png" alt="Logo" className="navbar-logo-img" />
          <span>Inspire Packers & Movers</span>
        </div>

        {/* HAMBURGER ICON */}
        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* NAV LINKS */}
        <ul className={isOpen ? "nav-links active" : "nav-links"}>
          <li><a href="#home" onClick={toggleMenu}>Home</a></li>
          <li><a href="#services" onClick={toggleMenu}>Services</a></li>
          <li><a href="#about" onClick={toggleMenu}>About</a></li>
          <li><a href="#contact" onClick={toggleMenu}>Contact</a></li>
        </ul>
      </nav>

      {/* DARK OVERLAY */}
      {isOpen && <div className="nav-overlay" onClick={toggleMenu}></div>}
    </>
  );
}

export default Navbar;