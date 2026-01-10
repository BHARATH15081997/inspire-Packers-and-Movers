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
  const locations = [
    "Adambakkam",
    "Adyar",
    "	Alandur",
    "Alapakkam",
    "Alwarpet",
    "Ambattur",
    "Anakaputhur",
    "Anna Nagar",
    "Arumbakkam",
    "Ashok Nagar",
    "Avadi",
    "Besant Nagar",
    "Chengalpattu",
    "Chennai Central",
    "Chennai Egmore",
    "Chetpet",
    "Chitlapakkam",
    "Choolaimedu",
    "Chromepet",
    "Covelong",
    "Echangadu",
    "ECR",
    "Egattur",
    "Egmore",
    "Guindy",
    "Injambakkam",
    "Iyyappanthangal",
    "Kanchipuram",
    "Karapakkam",
    "Kattupakkam",
    "Kelambakkam",
    "Kodambakkam",
    "Kottivakkam",
    "Koyambedu",
    "Kundrathur",
    "Maduravoyal",
    "Mahabalipuram",
    "Mambakkam",
    "Manapakkam",
    "Mangadu",
    "Medavakkam",
    "Meenambakkam",
    "Mylapore",
    "Nandambakkam",
    "Nanganallur",
    "Navallur",
    "Nayandahalli",
    "Neelankarai",
    "Nungambakkam",
    "OMR",
    "Oragadam",
    "Padur",
    "Palavakkam",
    "Pallavaram",
    "Pallikaranai",
    "Pammal",
    "Pazhavanthangal",
    "Perambur",
    "Perungudi",
    "Perungulathur",
    "Poonamallee",
    "Porur",
    "Purasawalkam",
    "Ramapuram",
    "Saidapet",
    "Saligramam",
    "Royapettah",
    "Sembakkam",
    "Sholinganallur",
    "Singaperumal Koil",
    "Sriperumbudur",
    "St. Thomas Mount",
    "T. Nagar",
    "Tambaram East",
    "Tambaram West",
    "Teynampet",
    "Thirumudivakkam",
    "Thiruninravur",
    "Thiruporur",
    "Thiruvanmiyur",
    "Thoraipakkam",
    "Urapakkam",
    "Uthandi",
    "Vadapalani",
    "Valasaravakkam",
    "Vandalur",
    "Velachery",
    "Vepery",
    "Virugambakkam",
    "Walajabad",
    "West Mambalam",
  ];
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "fullName") {
      const onlyText = value.replace(/[^a-zA-Z\s]/g, "");
      setFormData({ ...formData, [name]: onlyText });
      return;
    }
    if (name === "phone") {
      const onlyNums = value.replace(/[^0-9]/g, "");
      if (onlyNums.length <= 10) {
        setFormData({ ...formData, [name]: onlyNums });
      }
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  const handleWhatsAppSubmit = () => {
    const { fullName, phone, pickup, drop, service } = formData;
    if (!fullName.trim()) {
      alert("Please enter your Full Name.");
      return;
    }
    if (phone.length !== 10) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!pickup.trim() || !drop.trim()) {
      alert("Please provide both Pick-up and Drop locations.");
      return;
    }
    if (service === "Select Service") {
      alert("Please select a service type.");
      return;
    }

    const phoneNumber = "+919566222062";
    const message =
      `*New Moving Quote Request*%0A` +
      `--------------------------%0A` +
      `*Name:* ${fullName}%0A` +
      `*Phone:* ${phone}%0A` +
      `*From:* ${pickup}%0A` +
      `*To:* ${drop}%0A` +
      `*Service:* ${service}`;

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
        placeholder="10-Digit Mobile Number"
        value={formData.phone}
        onChange={handleChange}
      />
      <input
        list="pickup-suggestions"
        name="pickup"
        type="text"
        placeholder="Pick-up Location"
        value={formData.pickup}
        onChange={handleChange}
      />
      <datalist id="pickup-suggestions">
        {locations.map((loc, index) => (
          <option key={index} value={loc} />
        ))}
      </datalist>
      <input
        list="drop-suggestions"
        name="drop"
        type="text"
        placeholder="Drop Location"
        value={formData.drop}
        onChange={handleChange}
      />
      <datalist id="drop-suggestions">
        {locations.map((loc, index) => (
          <option key={index} value={loc} />
        ))}
      </datalist>

      <select name="service" value={formData.service} onChange={handleChange}>
        <option disabled>Select Service</option>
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
