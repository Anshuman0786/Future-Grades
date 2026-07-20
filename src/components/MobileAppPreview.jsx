import { MessageSquare, LayoutDashboard, ClipboardCheck, TrendingUp, Apple, PlayCircle } from "lucide-react";
import useReveal from "../hooks/useReveal.js";
import "./MobileAppPreview.css";

const screens = [
  { icon: MessageSquare, label: "AI Chat", accent: true },
  { icon: LayoutDashboard, label: "Learning Dashboard" },
  { icon: ClipboardCheck, label: "Practice Tests" },
];

export default function MobileAppPreview() {
  const { ref, inView } = useReveal();

  return (
    <section className="fgai-section" ref={ref}>
      <div className="fgai-container fgai-app">
        <div className="fgai-app__copy">
          <span className="fgai-eyebrow">Learn On The Go</span>
          <h2 className="fgai-h2">Your AI Teacher, right in your pocket</h2>
          <p className="fgai-h2-sub" style={{ margin: "16px 0 28px" }}>
            Chat with your AI Teacher, follow your dashboard, take practice tests, and
            track progress reports — anytime, on any device.
          </p>

          <ul className="fgai-app__list">
            <li>
              <TrendingUp size={16} /> Real-time progress reports
            </li>
            <li>
              <ClipboardCheck size={16} /> Practice tests offline-ready
            </li>
            <li>
              <MessageSquare size={16} /> Instant AI chat, wherever you are
            </li>
          </ul>

          <div className="fgai-app__badges">
            <div className="fgai-app__badge">
              <Apple size={20} />
              <div>
                <span>Download on the</span>
                <strong>App Store</strong>
              </div>
            </div>
            <div className="fgai-app__badge">
              <PlayCircle size={20} />
              <div>
                <span>Get it on</span>
                <strong>Google Play</strong>
              </div>
            </div>
          </div>
        </div>

        <div className={`fgai-app__phones ${inView ? "fgai-in-view" : ""}`}>
          {screens.map((screen, index) => (
            <div
              className={`fgai-phone ${screen.accent ? "fgai-phone--front" : ""}`}
              key={screen.label}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div className="fgai-phone__notch" />
              <div className="fgai-phone__screen">
                <screen.icon size={28} />
                <span>{screen.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
