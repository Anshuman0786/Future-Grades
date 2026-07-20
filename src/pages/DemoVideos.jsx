import { Clapperboard } from "lucide-react";
import Layout from "../components/Layout.jsx";
import "./DemoVideos.css";

const SAMPLE_VIDEO_URL =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

const demos = [
  {
    id: "doubt-solving",
    title: "AI Doubt Solving Demo",
    description:
      "Watch a real doubt get solved step-by-step, from a typed question to a full worked explanation.",
    duration: "2:14",
  },
  {
    id: "mock-test",
    title: "Mock Test Walkthrough",
    description:
      "A full walkthrough of taking an AI-generated mock test and reading the score report afterward.",
    duration: "3:02",
  },
  {
    id: "study-planner",
    title: "Study Planner Demo",
    description:
      "See how the personalized study planner builds a daily schedule and re-balances itself weekly.",
    duration: "1:48",
  },
];

export default function DemoVideos() {
  return (
    <Layout>
      <section className="fgai-section">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">
              <Clapperboard size={14} />
              Demo Videos
            </span>
            <h2 className="fgai-h2">See FutureGrades in action</h2>
            <p className="fgai-h2-sub">
              Short walkthroughs of the AI Teacher, mock tests, and study planner —
              no sign-up required to watch.
            </p>
          </div>

          <div className="fgai-grid fgai-grid-3">
            {demos.map((demo) => (
              <div className="fgai-demo-card fgai-card" key={demo.id}>
                <video
                  className="fgai-demo-card__video"
                  src={SAMPLE_VIDEO_URL}
                  controls
                  preload="metadata"
                />
                <div className="fgai-demo-card__body">
                  <div className="fgai-demo-card__head">
                    <h3>{demo.title}</h3>
                    <span>{demo.duration}</span>
                  </div>
                  <p>{demo.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
