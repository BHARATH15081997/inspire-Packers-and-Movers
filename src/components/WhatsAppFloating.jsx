export default function WhatsAppFloating() {
  const phoneNumber = "+919566222062";
  const message = "Hi! I'm interested in your moving services.";

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappURL}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <i className="fa-brands fa-whatsapp"></i>
      <span className="tooltip-text">Chat with us</span>
    </a>
  );
}
export { WhatsAppFloating };
