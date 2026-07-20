import { Link, useNavigate } from "react-router-dom";
import {
  Mic2,
  ArrowRight,
  Sparkles,
  AudioLines,
  Smile,
  MessageSquareText,
  Compass,
} from "lucide-react";
import Layout from "../../components/Layout.jsx";
import TestimonialCard from "../../components/TestimonialCard.jsx";
import useRequireAuth from "../../hooks/useRequireAuth.js";
import { programs } from "../../data/programs.js";
import "./CoursePage.css";

const stats = [
  { label: "Conversation Scenarios", value: "120+" },
  { label: "Avg. Fluency Gain", value: "+40%" },
  { label: "Daily Practice Time", value: "10 min" },
  { label: "Accent Neutral Modes", value: "3" },
];

const syllabus = [
  {
    subject: "Foundations",
    topics: ["Everyday Vocabulary", "Sentence Structure", "Pronunciation Basics"],
  },
  {
    subject: "Real Conversations",
    topics: ["Interviews", "Group Discussions", "Phone Calls", "Small Talk"],
  },
  {
    subject: "Confidence Building",
    topics: ["Public Speaking", "Storytelling", "Impromptu Speaking"],
  },
];

const aiDoes = [
  {
    icon: AudioLines,
    title: "Live AI conversation practice",
    text: "Talk naturally with an AI voice partner that responds in real time, just like a real conversation partner.",
  },
  {
    icon: MessageSquareText,
    title: "Instant pronunciation feedback",
    text: "Every sentence you speak is checked for pronunciation and clarity, with gentle, specific corrections.",
  },
  {
    icon: Smile,
    title: "Confidence-building daily drills",
    text: "Short, low-pressure daily scenarios build speaking confidence gradually instead of throwing you into the deep end.",
  },
  {
    icon: Compass,
    title: "Scenario-based fluency paths",
    text: "Practice paths are built around real situations — interviews, calls, presentations — not abstract grammar drills.",
  },
];

const studyPlan = [
  { day: "Day 1–2", focus: "Foundations: vocabulary + pronunciation warm-ups" },
  { day: "Day 3", focus: "Live AI conversation: everyday small talk scenario" },
  { day: "Day 4", focus: "Live AI conversation: mock interview practice" },
  { day: "Day 5", focus: "Storytelling drill + instant pronunciation feedback review" },
  { day: "Day 6–7", focus: "Free-form conversation session + fluency progress report" },
];

const testimonials = [
  {
    id: "eng-1",
    name: "Meera Nair",
    goal: "English Speaking Fluency",
    achievement: "Speaks confidently in interviews",
    rating: 4,
    quote:
      "Practicing conversations with the AI voice tutor made me so much more comfortable speaking in public.",
  },
  {
    id: "eng-2",
    name: "Karan Bhatt",
    goal: "Interview Readiness",
    achievement: "Cleared 3 campus interviews",
    rating: 5,
    quote:
      "The mock interview scenarios felt real. By the third practice session, I wasn't nervous anymore.",
  },
];

export default function EnglishSpeaking() {
  const navigate = useNavigate();
  const requireAuth = useRequireAuth();
  const otherTracks = programs.filter((p) => p.id !== "english-speaking");

  return (
    <Layout>
      <section className="fgai-section fgai-course-hero">
        <div className="fgai-blob fgai-hero__blob-b" />
        <div className="fgai-container fgai-course-hero__inner">
          <span className="fgai-course-hero__icon">
            <Mic2 size={28} />
          </span>
          <span className="fgai-eyebrow">
            <Sparkles size={14} />
            English Speaking
          </span>
          <h1 className="fgai-h2">Speak with confidence, one conversation at a time</h1>
          <p className="fgai-course-hero__lead">
            Build real spoken fluency through live conversation practice with an AI
            voice partner — not grammar worksheets. Get instant pronunciation feedback
            and grow confident enough to speak up anywhere.
          </p>

          <div className="fgai-course-hero__ctas">
            <button
              type="button"
              className="fgai-btn fgai-btn-primary"
              onClick={() => requireAuth(() => navigate("/pricing"), "/pricing")}
            >
              Start Preparing
              <ArrowRight size={16} />
            </button>
            <Link to="/pricing" className="fgai-btn fgai-btn-secondary">
              See Pricing
            </Link>
          </div>

          <div className="fgai-course-hero__stats">
            {stats.map((stat) => (
              <div key={stat.label} className="fgai-card fgai-course-hero__stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fgai-section fgai-section--alt">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">Curriculum Breakdown</span>
            <h2 className="fgai-h2">From foundations to real conversations</h2>
          </div>
          <div className="fgai-course-syllabus">
            {syllabus.map((s) => (
              <div key={s.subject} className="fgai-card fgai-course-syllabus__subject">
                <h3>{s.subject}</h3>
                <div className="fgai-course-syllabus__topics">
                  {s.topics.map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fgai-section">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">What Your AI Teacher Does</span>
            <h2 className="fgai-h2">Built specifically for spoken fluency</h2>
          </div>
          <div className="fgai-course-ai">
            {aiDoes.map((item) => (
              <div key={item.title} className="fgai-course-ai__item">
                <item.icon size={20} />
                <p>
                  <strong>{item.title}</strong>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fgai-section fgai-section--alt">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">Sample Study Plan</span>
            <h2 className="fgai-h2">One week, fully mapped out</h2>
          </div>
          <div className="fgai-course-plan">
            {studyPlan.map((row) => (
              <div key={row.day} className="fgai-card fgai-course-plan__row">
                <strong>{row.day}</strong>
                <span>{row.focus}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fgai-section">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">Success Stories</span>
            <h2 className="fgai-h2">Students speaking with confidence</h2>
          </div>
          <div className="fgai-testimonials-row">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      <section className="fgai-section fgai-section--alt">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">Explore Other Tracks</span>
            <h2 className="fgai-h2">Preparing for more than one goal?</h2>
          </div>
          <div className="fgai-course-other">
            {otherTracks.map((track) => (
              <Link key={track.id} to={track.to} className="fgai-card fgai-course-other__item">
                <Compass size={16} />
                {track.title}
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
