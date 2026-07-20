import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Layout from "../components/Layout.jsx";
import { getIcon } from "../data/iconMap.js";
import { programs } from "../data/programs.js";
import "./Courses.css";

export default function Courses() {
  return (
    <Layout>
      <section className="fgai-section fgai-courses-hero">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">Learning Programs</span>
            <h2 className="fgai-h2">Every course, one AI Teacher</h2>
            <p className="fgai-h2-sub">
              Browse the full catalog below, or jump straight into a dedicated track
              page for syllabus detail, sample study plans, and real student results.
            </p>
          </div>
        </div>
      </section>

      <section className="fgai-section fgai-section--alt">
        <div className="fgai-container fgai-courses-list">
          {programs.map((program) => {
            const Icon = getIcon(program.icon, "BookOpen");
            return (
              <div className="fgai-course-row fgai-card" key={program.id}>
                <div className="fgai-course-row__icon">
                  <Icon size={26} />
                </div>

                <div className="fgai-course-row__body">
                  <span className="fgai-program-card__tagline">{program.tagline}</span>
                  <h3 className="fgai-course-row__title">{program.title}</h3>
                  <p className="fgai-course-row__overview">{program.overview}</p>

                  <ul className="fgai-course-row__benefits">
                    {program.benefits.map((benefit) => (
                      <li key={benefit}>
                        <Check size={14} />
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <div className="fgai-course-row__stats">
                    {program.stats.map((stat) => (
                      <div key={stat.label} className="fgai-course-row__stat">
                        <strong>{stat.value}</strong>
                        <span>{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="fgai-course-row__cta">
                  <Link to={program.to} className="fgai-btn fgai-btn-primary">
                    View Full Details
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </Layout>
  );
}
