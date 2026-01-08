import { useState } from "react";
import "./QuoteForm.css";

export default function QuoteForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    pickup: "",
    drop: "",
    service: "Select Service",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleWhatsAppSubmit = () => {
    if (
      !formData.fullName.trim() ||
      !formData.phone.trim() ||
      !formData.pickup.trim() ||
      !formData.drop.trim() ||
      formData.service === "Select Service"
    ) {
      alert("Please fill in all the details before sending.");
      return; 
    }
    const phoneNumber = "+919566222062"; //

    const message =
      `*New Moving Quote Request*%0A` +
      `--------------------------%0A` +
      `*Name:* ${formData.fullName}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*From:* ${formData.pickup}%0A` +
      `*To:* ${formData.drop}%0A` +
      `*Service:* ${formData.service}`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;

    window.open(whatsappURL, "_blank");

    setFormData({
      fullName: "",
      phone: "",
      pickup: "",
      drop: "",
      service: "Select Service",
    });
  };

  return (
    <div className="quote-box">
      <h3>Get a Free Moving Quote</h3>

      <input
        name="fullName"
        type="text"
        placeholder="Full Name"
        value={formData.fullName} 
        onChange={handleChange}
      />
      <input
        name="phone"
        type="tel"
        placeholder="Phone Number"
        value={formData.phone} 
        onChange={handleChange}
      />
      <input
        name="pickup"
        type="text"
        placeholder="Pick-up Location"
        value={formData.pickup} 
        onChange={handleChange}
      />
      <input
        name="drop"
        type="text"
        placeholder="Drop Location"
        value={formData.drop} 
        onChange={handleChange}
      />

      <select name="service" value={formData.service} onChange={handleChange}>
        <option>Select Service</option>
        <option>Home Relocation</option>
        <option>Office Relocation</option>
        <option>Vehicle Transport</option>
        <option>Direct Visit & On-site Survey</option>
        <option>AC Installation & Uninstallation</option>
        <option>TV Installation & Uninstallation</option>
      </select>

      <button className="btn-whatsapp" onClick={handleWhatsAppSubmit}>
        <i className="fa-brands fa-whatsapp"></i>
        Send to WhatsApp
      </button>
    </div>
  );
}
