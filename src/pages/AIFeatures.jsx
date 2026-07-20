import { Sparkles } from "lucide-react";
import Layout from "../components/Layout.jsx";
import { getIcon } from "../data/iconMap.js";
import { features } from "../data/features.js";
import "./AIFeatures.css";

export default function AIFeatures() {
  return (
    <Layout>
      <section className="fgai-section">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">
              <Sparkles size={14} />
              AI Features
            </span>
            <h2 className="fgai-h2">Everything a great teacher does — on demand</h2>
            <p className="fgai-h2-sub">
              A closer look at every AI-powered tool in FutureGrades, what it actually
              does, and a real example of it in action.
            </p>
          </div>

          <div className="fgai-af-list">
            {features.map((feature) => {
              const Icon = getIcon(feature.icon, "Sparkles");
              return (
                <div className="fgai-af-item fgai-card" key={feature.id}>
                  <div className="fgai-af-item__visual">
                    <span className="fgai-af-item__icon">
                      <Icon size={22} />
                    </span>
                    <div className="fgai-af-item__mock">
                      <span className="fgai-af-item__mock-dot" />
                      <span className="fgai-af-item__mock-bar" />
                      <span className="fgai-af-item__mock-bar fgai-af-item__mock-bar--short" />
                    </div>
                  </div>

                  <div className="fgai-af-item__body">
                    <h3 className="fgai-af-item__title">{feature.title}</h3>
                    <p className="fgai-af-item__detail">{feature.detail}</p>
                    <div className="fgai-af-item__usecase">
                      <span>Use case</span>
                      <p>{feature.useCase}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
}
