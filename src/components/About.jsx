import { useEffect, useState } from "react";
import "./About.css";

function Counter({ end, suffix }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2500;
    const step = end / (duration / 90);

    const interval = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(interval);
      } else {
        setCount(Math.floor(start));
      }
    }, 90);

    return () => clearInterval(interval);
  }, [end]);

  return (
    <span className="counter">
      {count}
      {suffix}
    </span>
  );
}

function About() {
  return (
    <section className="about">
      <h2 style={{}}>About</h2>
      <div className="about-wrapper">
        <h2>About Inspire Packers & Movers</h2>

        <p>
Inspire Packers & Movers is a trusted name in providing reliable and affordable relocation services. With a strong focus on customer satisfaction, we specialize in safe packing, careful handling, and timely delivery of goods. Our experienced professionals use high-quality packing materials and modern equipment to ensure damage-free shifting for homes, offices, and vehicles.

We understand that every move is unique, which is why we offer customized solutions to meet individual needs. From local shifting to long-distance relocation, we manage the entire process with transparency and professionalism. Our services include home relocation, office relocation, vehicle transportation, packing services, loading and unloading, and storage and warehousing.

At Inspire Packers & Movers, safety, efficiency, and trust are our core values. We aim to make every move smooth, stress-free, and affordable for our customers, ensuring peace of mind at every step.        </p>

      
        <div className="about-counters">
          <div>
            <Counter end={5} suffix="+" />
            <p>Years Experience</p>
          </div>

          <div>
            <Counter end={865} suffix="+" />
            <p>Happy Clients</p>
          </div>

          <div>
            <Counter end={24} suffix="/7" />
            <p>Support Available</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
