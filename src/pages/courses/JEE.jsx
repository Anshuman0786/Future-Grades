import { Link, useNavigate } from "react-router-dom";
import {
  Atom,
  ArrowRight,
  Sparkles,
  Zap,
  Target,
  Route as RouteIcon,
  BarChart3,
} from "lucide-react";
import Layout from "../../components/Layout.jsx";
import TestimonialCard from "../../components/TestimonialCard.jsx";
import useRequireAuth from "../../hooks/useRequireAuth.js";
import { programs } from "../../data/programs.js";
import "./CoursePage.css";

const stats = [
  { label: "Problem Sets", value: "30,000+" },
  { label: "Difficulty Levels", value: "5" },
  { label: "Avg. Accuracy Gain", value: "+22%" },
  { label: "Mock Tests / Month", value: "8" },
];

const syllabus = [
  {
    subject: "Physics",
    topics: ["Mechanics", "Electrodynamics", "Optics", "Modern Physics", "Thermodynamics"],
  },
  {
    subject: "Chemistry",
    topics: ["Physical Chemistry", "Organic Reactions", "Inorganic Chemistry", "Periodic Trends"],
  },
  {
    subject: "Mathematics",
    topics: ["Calculus", "Algebra", "Coordinate Geometry", "Trigonometry", "Probability"],
  },
];

const aiDoes = [
  {
    icon: Zap,
    title: "Speed-focused problem drills",
    text: "JEE rewards speed as much as accuracy. The AI times every practice set and flags where you're too slow, not just where you're wrong.",
  },
  {
    icon: RouteIcon,
    title: "Concept-to-application bridging",
    text: "Most JEE marks are lost translating a concept into a tricky application. The AI specifically drills that translation step.",
  },
  {
    icon: BarChart3,
    title: "Rank-focused analytics",
    text: "Performance is benchmarked against typical JEE cutoffs, not just percentage scores, so you know where you actually stand.",
  },
  {
    icon: Target,
    title: "Adaptive difficulty scaling",
    text: "As your accuracy improves on a topic, question difficulty automatically ramps up — so you're always working at your edge.",
  },
];

const studyPlan = [
  { day: "Day 1–2", focus: "Physics: Mechanics deep-dive + timed problem set" },
  { day: "Day 3", focus: "Chemistry: Physical Chemistry numericals + AI doubt review" },
  { day: "Day 4–5", focus: "Mathematics: Calculus + Coordinate Geometry practice" },
  { day: "Day 6", focus: "Full-length mixed mock test (Physics + Chemistry + Maths)" },
  { day: "Day 7", focus: "AI-generated revision notes + weak-topic flashcards" },
];

const testimonials = [
  {
    id: "jee-1",
    name: "Ishaan Verma",
    goal: "JEE Main & Advanced",
    achievement: "Mock test rank in top 5%",
    rating: 5,
    quote:
      "Instant doubt solving at 11pm before an exam is a game changer. It's like having a teacher on call 24x7.",
  },
  {
    id: "jee-2",
    name: "Priya Kulkarni",
    goal: "JEE Advanced 2026",
    achievement: "Physics accuracy up 30% in 8 weeks",
    rating: 5,
    quote:
      "The difficulty scaling actually pushed me — I stopped plateauing on easy problems I'd already mastered.",
  },
];

export default function JEE() {
  const navigate = useNavigate();
  const requireAuth = useRequireAuth();
  const otherTracks = programs.filter((p) => p.id !== "jee");

  return (
    <Layout>
      <section className="fgai-section fgai-course-hero">
        <div className="fgai-blob fgai-hero__blob-a" />
        <div className="fgai-container fgai-course-hero__inner">
          <span className="fgai-course-hero__icon">
            <Atom size={28} />
          </span>
          <span className="fgai-eyebrow">
            <Sparkles size={14} />
            JEE Main &amp; Advanced
          </span>
          <h1 className="fgai-h2">Crack JEE with an AI Teacher built for speed</h1>
          <p className="fgai-course-hero__lead">
            Physics, Chemistry, and Maths — sharpened for problem-solving speed and
            accuracy, not just concept recall. Your AI Teacher scales difficulty as you
            improve and shows you exactly where marks are slipping away.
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
            <span className="fgai-eyebrow">Syllabus Breakdown</span>
            <h2 className="fgai-h2">Every subject, mapped topic by topic</h2>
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
            <h2 className="fgai-h2">Built specifically for JEE prep</h2>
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
            <h2 className="fgai-h2">JEE aspirants learning with FutureGrades</h2>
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
            <h2 className="fgai-h2">Preparing for more than one exam?</h2>
          </div>
          <div className="fgai-course-other">
            {otherTracks.map((track) => (
              <Link key={track.id} to={track.to} className="fgai-card fgai-course-other__item">
                <RouteIcon size={16} />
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
