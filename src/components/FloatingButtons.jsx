import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import "./FloatingButtons.css";

function FloatingButtons() {
  return (
    <>
     <a
        href="tel:+919566222062"
         className="floating-call"
        aria-label="Call Us"
        rel="noopener noreferrer"
      >
        <FaPhoneAlt />
      </a>
    </>
  );
}

export default FloatingButtons;
