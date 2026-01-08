import { useState } from "react";
import "./Services.css";

const servicesData = [
  {
    id: 1,
    title: "Home Relocation",
    image: "/home-relocation.jpeg",
    short: "Smooth and stress-free house shifting.",
    details: `
We provide safe and hassle-free home relocation services. Our expert team
handles packing, loading, transportation, unloading, and unpacking with
utmost care. Using high-quality packing materials, we ensure damage-free
shifting and complete peace of mind.

Services include:
• Professional packing
• Secure transportation
• Careful loading & unloading
• Unpacking assistance
• On-time delivery
    `
  },
  {
    id: 2,
    title: "Office Relocation",
    image: "/office-relocation.jpeg",
    short: "Professional office moving services.",
    details: `
Our office relocation services are designed to ensure minimal downtime
and maximum efficiency. We carefully plan and execute each move,
handling furniture, documents, and IT equipment securely.

Services include:
• Planned & organized shifting
• Safe handling of IT equipment
• Minimal business disruption
• Confidential document handling
• Timely project completion
    `
  },
  {
    id: 3,
    title: "Vehicle Transport",
    image: "/vehicle-transport.jpeg",
    short: "Safe car & bike transport.",
    details: `
We offer reliable and secure vehicle transportation services for cars
and bikes. Using specialized carriers, we ensure your vehicle reaches
its destination without scratches or damage.

Services include:
• Enclosed & open carriers
• Door-to-door delivery
• Damage-free transport
• Insurance support
• Nationwide coverage
    `
  },
  {
    id: 4,
    title: "Storage & Warehousing",
    image: "/storage.jpeg",
    short: "Secure storage solutions.",
    details: `
Our storage and warehousing facilities are safe, clean, and well-maintained.
Ideal for short-term and long-term storage needs, your goods remain protected
at all times.

Services include:
• CCTV monitored facilities
• Climate-controlled storage
• Pest-free warehouses
• Flexible storage duration
• Easy access & retrieval
    `
  },
  {
    id: 5,
    title: "Loading & Unloading",
    image: "/loading-unloading.jpeg",
    short: "Safe handling of goods.",
    details: `
Our trained professionals ensure safe and efficient loading and unloading
of goods using proper tools and techniques to prevent damage.

Services include:
• Skilled manpower
• Modern lifting tools
• Careful handling of heavy items
• Damage prevention
• Fast & efficient execution
    `
  },
  {
  id: 6,
  title: "TV Installation & Uninstallation",
  image: "/tv-service.jpeg",  
  short: "Expert wall mounting and secure setup services.",
  details: `
We offer professional TV mounting and setup solutions to ensure 
your entertainment system is secure, level, and perfectly positioned.

Services include:
• Secure wall mounting (LED/OLED/Curved)
• Hidden wire & cable management
• Brackets & hardware installation
• Safe uninstallation & transport packing
• Soundbar & home theater integration
• Post-setup testing & calibration
  `
},
  {
  id: 7,
  title: "AC Installation & Uninstallation",
  image: "/ac-service.jpeg", 
  short: "Professional cooling solutions for home and office.",
  details: `
Our certified technicians provide end-to-end AC services, ensuring 
maximum cooling efficiency and leak-proof installations.

Services include:
• Split & Window AC installation
• Gas pressure check & top-up
• Copper pipe insulation & layout
• Safe uninstallation & gas saving
• Bracket mounting & outdoor unit setup
• Post-installation performance testing
  `
},
{
  id: 8, 
  title: "Direct Visit & On-site Survey",
  image: "/direct-visit.jpeg", 
  short: "Get a 100% accurate quote with a doorstep inspection.",
  details: `
We offer a professional on-site visit to assess your moving needs 
and provide a transparent, binding cost estimate.

Services include:
• Doorstep volume & weight assessment
• Fragile & oversized item evaluation
• Packing requirement analysis
• Logistics & floor access planning
• Immediate on-spot quotation
• Professional move-consultation
  `
}
];

function Services({ activeId, setActiveId }) {
  const handleToggle = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="services" id="services">
      <h2>Our Services</h2>
      <div className="services-grid">
        {servicesData.map((service) => (
          <div key={service.id} className="service-card">
            <img src={service.image} alt={service.title} />
            <h3>{service.title}</h3>
            <p>{service.short}</p>

            <button 
              className="details-btn"
              onClick={() => handleToggle(service.id)}
            >
              {activeId === service.id ? "Hide Details" : "View Details"}
            </button>

            {activeId === service.id && (
              <div className="service-details">
                {service.details.trim().split("\n").map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
