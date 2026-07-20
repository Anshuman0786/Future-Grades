import {
  Clock,
  UserCheck,
  Zap,
  Route,
  Layers3,
  FileBarChart2,
  Smartphone,
  LineChart,
} from "lucide-react";
import useReveal from "../hooks/useReveal.js";
import "./WhyChooseUs.css";

const highlights = [
  { icon: Clock, text: "24×7 AI Teacher — always available, never tired" },
  { icon: UserCheck, text: "Personalized Learning built around your pace" },
  { icon: Zap, text: "Instant Doubt Solving, no waiting for office hours" },
  { icon: Route, text: "Adaptive Study Plans that adjust as you improve" },
  { icon: Layers3, text: "Interactive Learning Experience, not passive videos" },
  { icon: FileBarChart2, text: "Smart Performance Reports you actually understand" },
  { icon: Smartphone, text: "Learn Anytime, Anywhere — on any device" },
  { icon: LineChart, text: "Continuous Progress Tracking toward your goal" },
];

export default function WhyChooseUs() {
  const { ref, inView } = useReveal();

  return (
    <section id="why-us" className="fgai-section fgai-section--alt" ref={ref}>
      <div className="fgai-container fgai-why">
        <div className="fgai-why__copy">
          <span className="fgai-eyebrow">Why FutureGrades</span>
          <h2 className="fgai-h2">Built to actually move your grades</h2>
          <p className="fgai-h2-sub" style={{ margin: "16px 0 0" }}>
            Not another video library. A teacher that responds to you, every single day.
          </p>
        </div>

        <div className={`fgai-why__grid ${inView ? "fgai-in-view" : ""}`}>
          {highlights.map((item, index) => (
            <div
              className="fgai-why__item"
              key={item.text}
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <span className="fgai-why__icon">
                <item.icon size={18} />
              </span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
