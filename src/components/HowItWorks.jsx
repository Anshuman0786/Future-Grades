import { steps } from "../data/steps.js";
import { getIcon } from "../data/iconMap.js";
import useReveal from "../hooks/useReveal.js";
import "./HowItWorks.css";

export default function HowItWorks() {
  const { ref, inView } = useReveal();

  return (
    <section id="how-it-works" className="fgai-section" ref={ref}>
      <div className="fgai-container">
        <div className="fgai-section-head">
          <span className="fgai-eyebrow">How It Works</span>
          <h2 className="fgai-h2">Your journey to exam-day confidence</h2>
          <p className="fgai-h2-sub">
            Seven simple steps take you from sign-up to a fully personalized AI-guided
            study routine.
          </p>
        </div>

        <div className={`fgai-hiw ${inView ? "fgai-in-view" : ""}`}>
          {steps.map((step, index) => {
            const Icon = getIcon(step.icon);
            return (
              <div className="fgai-hiw__step" key={step.id} style={{ transitionDelay: `${index * 80}ms` }}>
                <div className="fgai-hiw__node">
                  <Icon size={22} />
                </div>
                {index < steps.length - 1 && <span className="fgai-hiw__line" />}
                <div className="fgai-hiw__body">
                  <span className="fgai-hiw__index">Step {step.id}</span>
                  <h3 className="fgai-hiw__title">{step.title}</h3>
                  <p className="fgai-hiw__desc">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
