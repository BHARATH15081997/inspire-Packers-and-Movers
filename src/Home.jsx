import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Contact from "./components/Contact";
import WhyChoose from "./components/WhyChoose";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

function Home() {
  const [activeServiceId, setActiveServiceId] = useState(null);

  const handleFooterServiceClick = (id) => {
    setActiveServiceId(id);
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Navbar />
      <Hero />

      <section id="services">
        <Services activeId={activeServiceId} setActiveId={setActiveServiceId} />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <section id="why-choose">
        <WhyChoose />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <Footer onServiceClick={handleFooterServiceClick} />
    </>
  );
}

export default Home;
