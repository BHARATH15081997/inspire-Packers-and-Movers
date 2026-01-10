import "./Hero.css";
import QuoteForm from "./QuoteForm";

function Hero() {
  return (
    <section id="home" className="hero">
      {/* Dark overlay */}
      <div className="hero-overlay"></div>

      {/* Left content */}
      <div className="hero-content">
        <h1>Inspire Packers & <br /> Movers</h1>
        <p>
          Safe, Reliable & Affordable Home and Office Relocation Across India
        </p>

        <div className="hero-buttons">
          <a href="tel:+919566222062" className="btn btn-primary">
            Call Now
          </a>

          <a href="#services" className="btn btn-outline">
            Our Services
          </a>
        </div>
      </div>

      {/* Right form */}
      <div className="hero-form">
        <QuoteForm />
      </div>
    </section>
  );
}

export default Hero;
