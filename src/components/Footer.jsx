import "./Footer.css";
import {
  FaYoutube,
  FaInstagram,
  FaWhatsapp,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer({ onServiceClick }) {
  const handleQuickLink = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-box">
          <div className="footer-logo-container">
            <img
              src="/logo.png"
              alt="Inspire Logo"
              className="footer-logo-img"
            />
            <h3>Inspire Packers & Movers</h3>
          </div>
          <p>
            Safe, reliable, and affordable packing and moving services across
            India. We handle your move with care and professionalism.
          </p>
        </div>
        <div className="footer-box">
          <h4>Quick Links</h4>
          <ul className="footer-interactive-list">
            <li
              onClick={() => {
                handleQuickLink("home");
              }}
            >
              Home
            </li>
            <li onClick={() => handleQuickLink("services")}>Services</li>
            <li onClick={() => handleQuickLink("about")}>About Us</li>
            <li onClick={() => handleQuickLink("contact")}>Contact</li>
          </ul>
        </div>

        <div className="footer-box">
          <h4>Our Services</h4>
          <ul className="footer-interactive-list">
            <li onClick={() => onServiceClick(1)}>Home Relocation</li>
            <li onClick={() => onServiceClick(2)}>Office Relocation</li>
            <li onClick={() => onServiceClick(3)}>Vehicle Transport</li>
            <li onClick={() => onServiceClick(8)}>Direct Visit</li>
          </ul>
        </div>

        <div className="footer-box">
          <h4>Contact Us</h4>
          <div className="contact-item">
            <FaMapMarkerAlt className="contact-icon" />
            <a href="https://maps.google.com" target="_blank" rel="noreferrer">
              25 paulraj nagar,1st cross street kandanchavadi chennai 600096,
              Tamil Nadu, India
            </a>
          </div>
          <div className="contact-item">
            <FaPhoneAlt className="contact-icon" />
            <a href="tel:+919566222062">+91 95662 22062</a>
          </div>
          <div className="contact-item">
            <FaEnvelope className="contact-icon" />
            <a href="mailto:Inspiremovers@gmail.com">Inspiremovers@gmail.com</a>
          </div>
        </div>

        <div className="footer-box">
          <h4 className="follow">Follow Us</h4>
          <div className="social-icons">
            <a href="https://youtube.com" className="youtube">
              <FaYoutube />
            </a>
            <a href="https://www.instagram.com/inspire_packer_and_movers?igsh=Y2V6Z2M1eWQxNnlu" className="instagram">
              <FaInstagram />
            </a>
            <a href="https://wa.me/919566222062" className="whatsapp">
              <FaWhatsapp />
            </a>
            <a href="https://twitter.com" className="twitter">
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Inspire Packers & Movers. All Rights
        Reserved & Developed by{" "}
        <span style={{ color: "orange" }}>BHARATH P</span>
      </div>
    </footer>
  );
}

export default Footer;
