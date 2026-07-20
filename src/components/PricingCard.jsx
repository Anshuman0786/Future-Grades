import { Check, Sparkles } from "lucide-react";
import "./PricingCard.css";

export default function PricingCard({ plan, onSelect }) {
  return (
    <div className={`fgai-pricing-card ${plan.featured ? "fgai-pricing-card--featured" : "fgai-card"}`}>
      {plan.featured && (
        <span className="fgai-pricing-card__badge">
          <Sparkles size={13} />
          {plan.badge}
        </span>
      )}

      <h3 className="fgai-pricing-card__name">{plan.name}</h3>
      <p className="fgai-pricing-card__desc">{plan.description}</p>

      <div className="fgai-pricing-card__price">
        <span className="fgai-pricing-card__amount">{plan.price}</span>
        <span className="fgai-pricing-card__period">{plan.period}</span>
      </div>

      <button
        type="button"
        onClick={onSelect}
        className={`fgai-btn fgai-btn-block ${
          plan.featured ? "fgai-btn-primary" : "fgai-btn-secondary"
        }`}
      >
        {plan.cta}
      </button>

      <ul className="fgai-pricing-card__features">
        {plan.features.map((feature) => (
          <li key={feature}>
            <Check size={15} />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}
