import { useEffect, useState } from "react";
import {
  MessageCircleQuestion,
  Lightbulb,
  ListChecks,
  NotebookText,
  ArrowRightCircle,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import "./AIDemoSection.css";

const demoSteps = [
  {
    icon: MessageCircleQuestion,
    label: "Student asks",
    title: "“Why does ice float on water?”",
    body: "You ask your AI Teacher anything — in your own words, no need to phrase it perfectly.",
  },
  {
    icon: Lightbulb,
    label: "AI explains",
    title: "AI breaks down the concept",
    body: "Ice is less dense than liquid water because its molecules form an open hexagonal lattice, so it floats.",
  },
  {
    icon: ListChecks,
    label: "AI generates practice",
    title: "3 practice questions created",
    body: "“Why does density change when water freezes?” and two more, matched to your level.",
  },
  {
    icon: NotebookText,
    label: "AI provides revision notes",
    title: "Concept summarized for revision",
    body: "A crisp, 4-line note on density and states of matter is saved to your revision deck.",
  },
  {
    icon: ArrowRightCircle,
    label: "AI recommends next topic",
    title: "Suggested next: “States of Matter”",
    body: "Based on this doubt, your AI Teacher queues up a related topic to strengthen the concept.",
  },
];

export default function AIDemoSection() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % demoSteps.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [playing]);

  const goTo = (index) => {
    setPlaying(false);
    setActive((index + demoSteps.length) % demoSteps.length);
  };

  return (
    <section id="ai-demo" className="fgai-section fgai-section--alt">
      <div className="fgai-container">
        <div className="fgai-section-head">
          <span className="fgai-eyebrow">See It In Action</span>
          <h2 className="fgai-h2">Watch the AI Teacher solve a doubt, live</h2>
          <p className="fgai-h2-sub">
            A real walkthrough of how one question turns into an explanation, practice,
            revision notes, and a next step — automatically.
          </p>
        </div>

        <div className="fgai-demo">
          <div className="fgai-demo__tabs">
            {demoSteps.map((step, index) => (
              <button
                key={step.label}
                className={`fgai-demo__tab ${index === active ? "fgai-demo__tab--active" : ""}`}
                onClick={() => goTo(index)}
              >
                <step.icon size={16} />
                {step.label}
              </button>
            ))}
          </div>

          <div className="fgai-demo__panel fgai-glass">
            <div className="fgai-demo__panel-icon">
              {(() => {
                const Icon = demoSteps[active].icon;
                return <Icon size={26} />;
              })()}
            </div>
            <h3 className="fgai-demo__panel-title">{demoSteps[active].title}</h3>
            <p className="fgai-demo__panel-body">{demoSteps[active].body}</p>

            <div className="fgai-demo__controls">
              <button
                className="fgai-demo__nav-btn"
                onClick={() => goTo(active - 1)}
                aria-label="Previous step"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="fgai-demo__dots">
                {demoSteps.map((step, index) => (
                  <span
                    key={step.label}
                    className={`fgai-demo__dot ${index === active ? "fgai-demo__dot--active" : ""}`}
                  />
                ))}
              </div>

              <button
                className="fgai-demo__nav-btn"
                onClick={() => goTo(active + 1)}
                aria-label="Next step"
              >
                <ChevronRight size={18} />
              </button>

              <button
                className="fgai-demo__play-btn"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause autoplay" : "Resume autoplay"}
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
