import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { getIcon } from "../data/iconMap.js";
import "./ProgramCard.css";

export default function ProgramCard({ program }) {
  const Icon = getIcon(program.icon, "BookOpen");

  return (
    <div className="fgai-program-card fgai-card">
      <div className="fgai-program-card__icon">
        <Icon size={24} />
      </div>
      <h3 className="fgai-program-card__title">{program.title}</h3>
      <p className="fgai-program-card__tagline">{program.tagline}</p>
      <p className="fgai-program-card__desc">{program.description}</p>

      <ul className="fgai-program-card__benefits">
        {program.benefits.map((benefit) => (
          <li key={benefit}>
            <Check size={15} />
            {benefit}
          </li>
        ))}
      </ul>

      <Link to={program.to} className="fgai-program-card__cta">
        Explore
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}
