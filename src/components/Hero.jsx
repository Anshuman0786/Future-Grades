import { Link, useNavigate } from "react-router-dom";
import { Play, Sparkles, BrainCircuit, CalendarCheck, Target } from "lucide-react";
import useRequireAuth from "../hooks/useRequireAuth.js";
import "./Hero.css";

export default function Hero() {
  const navigate = useNavigate();
  const requireAuth = useRequireAuth();

  return (
    <section id="home" className="fgai-hero">
      <div className="fgai-blob fgai-hero__blob-a" />
      <div className="fgai-blob fgai-hero__blob-b" />

      <div className="fgai-container fgai-hero__inner">
        <div className="fgai-hero__copy">
          <span className="fgai-eyebrow">
            <Sparkles size={14} />
            Powered by AI
          </span>
          <h1 className="fgai-hero__title">
            Meet Your Personal <span className="fgai-gradient-text">AI Teacher</span>
          </h1>
          <p className="fgai-hero__subtitle">
            Learn smarter with an AI tutor that explains concepts, solves doubts instantly,
            creates personalized study plans, and helps you prepare for Board Exams, NEET,
            JEE, and English Speaking.
          </p>
          <div className="fgai-hero__ctas">
            <button
              type="button"
              className="fgai-btn fgai-btn-primary"
              onClick={() => requireAuth(() => navigate("/courses"), "/courses")}
            >
              Start Learning Free
            </button>
            <Link to="/demo" className="fgai-btn fgai-btn-secondary">
              <Play size={16} />
              Watch Demo
            </Link>
          </div>

          <div className="fgai-hero__trustline">
            Trusted by students preparing for CBSE, ICSE, State Boards, NEET &amp; JEE
          </div>
        </div>

        <div className="fgai-hero__visual">
          <div className="fgai-hero__chat fgai-glass">
            <div className="fgai-hero__chat-head">
              <span className="fgai-hero__chat-dot" />
              AI Teacher
              <span className="fgai-hero__chat-status">online</span>
            </div>
            <div className="fgai-hero__chat-body">
              <div className="fgai-hero__bubble fgai-hero__bubble--user">
                Can you explain Newton's Second Law simply?
              </div>
              <div className="fgai-hero__bubble fgai-hero__bubble--ai">
                Sure! Force equals mass times acceleration — F = ma. The heavier
                something is, the more force you need to speed it up. Want a
                real-life example?
              </div>
              <div className="fgai-hero__bubble fgai-hero__bubble--user">
                Yes please!
              </div>
              <div className="fgai-hero__typing">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>

          <div className="fgai-hero__float fgai-hero__float--a fgai-glass">
            <BrainCircuit size={18} />
            Adaptive Learning
          </div>
          <div className="fgai-hero__float fgai-hero__float--b fgai-glass">
            <CalendarCheck size={18} />
            Study Plan Ready
          </div>
          <div className="fgai-hero__float fgai-hero__float--c fgai-glass">
            <Target size={18} />
            94% Accuracy
          </div>
        </div>
      </div>
    </section>
  );
}
