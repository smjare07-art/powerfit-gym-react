import { useEffect, useState } from "react";

import Amit from "../assets/testimonials/Amit.jpg";
import Rahul from "../assets/testimonials/Rahul.jpg";
import Sneha from "../assets/testimonials/Sneha.jpeg";

const reviews = [
  {
    img: Rahul,
    text: "Best gym with great trainers!",
    name: "Rahul"
  },
  {
    img: Sneha,
    text: "Lost 10kg in 3 months 💪",
    name: "Sneha"
  },
  {
    img: Amit,
    text: "Clean gym and good equipment",
    name: "Amit"
  }
];

function Testimonials() {
  const [index, setIndex] = useState(0);

  // Auto change every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section">
      <h2 className="section-title">What Our Members Say</h2>

      <div className="single-review">
        <div className="testimonial-card fade">
          <img src={reviews[index].img} alt={reviews[index].name} />
          <p>"{reviews[index].text}"</p>
          <h4>- {reviews[index].name}</h4>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
