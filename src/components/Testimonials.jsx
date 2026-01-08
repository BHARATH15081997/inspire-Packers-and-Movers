import "./Testimonials.css";
import { FaStar } from "react-icons/fa";

function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Ramesh Kumar",
      city: "Chennai",
      text: "Excellent service! My household items were packed safely and delivered on time. Very professional team.",
    },
    {
      id: 2,
      name: "Priya Sharma",
      city: "Chennai",
      text: "Smooth and stress-free office relocation. Highly recommended Inspire Packers & Movers.",
    },
    {
      id: 3,
      name: "Ankit Verma",
      city: "Chennai",
      text: "Affordable pricing and great coordination. My car was delivered without a scratch.",
    },
  ];

  return (
    <section className="testimonials">
      <h2>What Our Clients Say</h2>
      <p className="subtitle">
        Trusted by thousands of happy customers across India
      </p>

      <div className="testimonial-grid">
        {reviews.map((review) => (
          <div className="testimonial-card" key={review.id}>
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>

            <p className="review-text">“{review.text}”</p>

            <h4>{review.name}</h4>
            <span>{review.city}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
