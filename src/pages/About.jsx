import { Rocket, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import Layout from "../components/Layout.jsx";
import "./About.css";

const values = [
  {
    icon: Rocket,
    title: "Learning, personalized",
    text: "Every student learns differently. Our AI adapts to the individual, not the other way around.",
  },
  {
    icon: HeartHandshake,
    title: "Access for everyone",
    text: "A great teacher shouldn't depend on your postcode or your budget — everyone deserves one.",
  },
  {
    icon: ShieldCheck,
    title: "Built on trust",
    text: "Accurate explanations, honest progress reports, and no dark patterns — ever.",
  },
];

export default function About() {
  return (
    <Layout>
      <section className="fgai-section fgai-about-hero">
        <div className="fgai-blob fgai-hero__blob-a" />
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">
              <Sparkles size={14} />
              About FutureGrades
            </span>
            <h2 className="fgai-h2">
              Building the future of learning with <span className="fgai-gradient-text">AI</span>
            </h2>
            <p className="fgai-h2-sub">
              FutureGrades started with a simple observation: the best students weren't
              smarter — they had better access to explanation, practice, and feedback.
              We built an AI Teacher to make that access available to every student
              preparing for Board Exams, NEET, JEE, or English fluency.
            </p>
          </div>
        </div>
      </section>

      <section className="fgai-section fgai-section--alt">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">Our Mission</span>
            <h2 className="fgai-h2">One AI Teacher, available to every student</h2>
            <p className="fgai-h2-sub">
              We're building toward a world where quality teaching isn't limited by
              class size, location, or timing — where every student gets a tutor that
              knows exactly where they're stuck and exactly how to help.
            </p>
          </div>

          <div className="fgai-grid fgai-grid-3">
            {values.map((value) => (
              <div className="fgai-card fgai-about-value" key={value.title}>
                <span className="fgai-about-value__icon">
                  <value.icon size={22} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fgai-section">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">The Team</span>
            <h2 className="fgai-h2">Educators, engineers, and AI researchers</h2>
            <p className="fgai-h2-sub">
              A small team of former teachers, ML engineers, and exam-prep specialists,
              obsessed with making one-on-one quality teaching scale to millions of
              students.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
