import { getIcon } from "../data/iconMap.js";
import "./FeatureCard.css";

export default function FeatureCard({ feature }) {
  const Icon = getIcon(feature.icon, "Sparkles");

  return (
    <div className="fgai-feature-card fgai-card">
      <div className="fgai-feature-card__icon">
        <Icon size={22} />
      </div>
      <h3 className="fgai-feature-card__title">{feature.title}</h3>
      <p className="fgai-feature-card__desc">{feature.description}</p>
    </div>
  );
}
