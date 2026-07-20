import { Star, Quote } from "lucide-react";
import "./TestimonialCard.css";

export default function TestimonialCard({ testimonial }) {
  const initials = testimonial.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <div className="fgai-testimonial fgai-card">
      <Quote className="fgai-testimonial__quote-icon" size={26} />
      <div className="fgai-testimonial__stars">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            size={14}
            fill={index < testimonial.rating ? "currentColor" : "none"}
          />
        ))}
      </div>
      <p className="fgai-testimonial__text">“{testimonial.quote}”</p>

      <div className="fgai-testimonial__footer">
        <div className="fgai-testimonial__avatar">{initials}</div>
        <div>
          <div className="fgai-testimonial__name">{testimonial.name}</div>
          <div className="fgai-testimonial__goal">{testimonial.goal}</div>
          <div className="fgai-testimonial__achievement">{testimonial.achievement}</div>
        </div>
      </div>
    </div>
  );
}
