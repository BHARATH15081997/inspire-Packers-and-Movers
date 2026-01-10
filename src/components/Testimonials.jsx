import "./Testimonials.css";
import { FaStar, FaRegStar } from "react-icons/fa";

function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Suresh K",
      city: "Medavakkam, Chennai",
      text: "Excellent service! My household items were packed safely and delivered on time. Very professional team.",
      rating: 5,
    },
    {
      id: 2,
      name: "Arun J",
      city: "Perungudi, Chennai",
      text: "Smooth and stress-free office relocation. They handled the IT equipment with great care. Highly recommended!",
      rating: 4,
    },
    {
      id: 3,
      name: "Venkatesh U",
      city: "Echangadu, Chennai",
      text: "Affordable pricing and great coordination. My car was delivered to the destination without a single scratch.",
      rating: 5,
    },
    {
      id: 4,
      name: "Srikanth M",
      city: "Arumbakkam, Chennai",
      text: "The packing material used was high quality. Nothing broke during the long-distance shift. Very satisfied.",
      rating: 4,
    },
    {
      id: 5,
      name: "Priya S",
      city: "Kundrathur, Chennai",
      text: "Very punctual team. They started early and finished the loading quickly. Made my shifting very easy.",
      rating: 4,
    },
    {
      id: 6,
      name: "Vishnu Priya R",
      city: "Pazhavanthangal, Chennai",
      text: "Best moving experience I've had in years. The pricing was transparent and there were no hidden costs.",
      rating: 5,
    },
  ];

  return (
    <section className="testimonials">
      <h2>What Our Clients Say</h2>
      <p className="subtitle">
        Trusted by thousands of happy customers across chennai
      </p>

      <div className="testimonial-grid">
        {reviews.map((review) => (
          <div className="testimonial-card" key={review.id}>
            <div className="stars">
              {/* This logic renders filled stars up to the rating, and empty stars for the rest */}
              {[...Array(5)].map((_, i) => (
                i < review.rating ? 
                <FaStar key={i} color="#f8c656" /> : 
                <FaRegStar key={i} color="#f8c656" />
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