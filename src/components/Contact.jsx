import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const phoneNumber = "+919566222062";

    const whatsappMessage =
      `*New Contact Inquiry*%0A` +
      `--------------------------%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Email:* ${formData.email}%0A` +
      `*Subject:* ${formData.subject}%0A` +
      `*Message:* ${formData.message}`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;

    window.open(whatsappURL, "_blank");

    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <><h2 className="contact">Contact</h2>
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-info">
          <div className="info-overlay">
            <h2>Get In Touch</h2>
            <p>
              Have questions about your move? Our team is ready to help you
              24/7.
            </p>

            <div className="info-details">
              <div className="info-item">
                <i className="fa-solid fa-location-dot"></i>
                <div>
                  <h4>Location</h4>
                  <p>25 paulraj nagar,1st cross street kandanchavadi chennai 600096</p>
                </div>
              </div>

              <div className="info-item">
                <i className="fa-solid fa-phone-volume"></i>
                <div>
                  <h4>Call Us</h4>
                  <a href="tel:+919566222062" style={{color:"#0d19c6ff",textDecoration:"underline"}}><p>+919566222062</p></a>
                </div>
              </div>

              <div className="info-item">
                <i className="fa-solid fa-envelope-open-text"></i>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:Inspiremovers@gmail.com" style={{ color: "#1804adff", textDecoration: "underline" }}>Inspiremovers@gmail.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: FORM */}
        <div className="contact-form-wrapper">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="input-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <textarea
                name="message"
                rows="5"
                placeholder="How can we help?"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            
            <button
              type="submit"
              className="submit-btn"
              style={{ backgroundColor: "#25D366" }}
            >
              Send via WhatsApp <i className="fa-brands fa-whatsapp"></i>
            </button>
          </form>
        </div>
      </div>
    </section>
    </>
  );
}
