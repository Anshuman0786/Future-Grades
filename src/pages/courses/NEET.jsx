import { Link, useNavigate } from "react-router-dom";
import {
  FlaskConical,
  ArrowRight,
  Sparkles,
  BookOpen,
  Timer,
  ListChecks,
  TrendingUp,
} from "lucide-react";
import Layout from "../../components/Layout.jsx";
import TestimonialCard from "../../components/TestimonialCard.jsx";
import useRequireAuth from "../../hooks/useRequireAuth.js";
import { programs } from "../../data/programs.js";
import "./CoursePage.css";

const stats = [
  { label: "NCERT Topics", value: "180+" },
  { label: "Practice MCQs", value: "25,000+" },
  { label: "Avg. Rank Improvement", value: "Top 15%" },
  { label: "Mock Tests / Month", value: "6" },
];

const syllabus = [
  {
    subject: "Physics",
    topics: ["Mechanics", "Optics", "Electrostatics", "Modern Physics"],
  },
  {
    subject: "Chemistry",
    topics: ["Organic Chemistry", "Inorganic Chemistry", "Physical Chemistry"],
  },
  {
    subject: "Biology",
    topics: ["Human Physiology", "Genetics", "Ecology", "Plant Physiology", "Cell Biology"],
  },
];

const aiDoes = [
  {
    icon: BookOpen,
    title: "NCERT-anchored explanations",
    text: "NEET is won and lost on NCERT lines. Every explanation is traced back to the exact NCERT concept it's testing.",
  },
  {
    icon: ListChecks,
    title: "High-yield topic prioritization",
    text: "Not all topics carry equal weight. The AI ranks your daily practice by how often a topic actually appears in NEET.",
  },
  {
    icon: Timer,
    title: "Timed full-syllabus mocks",
    text: "180-minute, 200-question mocks that mirror the real NEET format, so exam-day pacing is never a surprise.",
  },
  {
    icon: TrendingUp,
    title: "Biology-weighted analytics",
    text: "Since Biology carries the most NEET marks, your performance dashboard weights it accordingly in every report.",
  },
];

const studyPlan = [
  { day: "Day 1–2", focus: "Biology: Human Physiology deep-dive + NCERT line-by-line recall" },
  { day: "Day 3", focus: "Chemistry: Organic reaction mechanisms + AI doubt review" },
  { day: "Day 4", focus: "Physics: Mechanics numericals, timed practice set" },
  { day: "Day 5–6", focus: "Full NEET-pattern mock test + detailed score breakdown" },
  { day: "Day 7", focus: "Revision notes across all 3 subjects + weak-topic flashcards" },
];

const testimonials = [
  {
    id: "neet-1",
    name: "Rohan Mehta",
    goal: "NEET 2026 Aspirant",
    achievement: "Biology accuracy up 35%",
    rating: 5,
    quote:
      "Daily practice recommendations kept me focused on exactly what I was weak at. No more guessing what to study.",
  },
  {
    id: "neet-2",
    name: "Sneha Iyer",
    goal: "NEET 2026 Aspirant",
    achievement: "Full mock score up 80 marks",
    rating: 5,
    quote:
      "The NCERT-anchored explanations finally made Biology click — I stopped memorizing and started understanding.",
  },
];

export default function NEET() {
  const navigate = useNavigate();
  const requireAuth = useRequireAuth();
  const otherTracks = programs.filter((p) => p.id !== "neet");

  return (
    <Layout>
      <section className="fgai-section fgai-course-hero">
        <div className="fgai-blob fgai-hero__blob-b" />
        <div className="fgai-container fgai-course-hero__inner">
          <span className="fgai-course-hero__icon">
            <FlaskConical size={28} />
          </span>
          <span className="fgai-eyebrow">
            <Sparkles size={14} />
            NEET Preparation
          </span>
          <h1 className="fgai-h2">Master NEET with NCERT-deep AI guidance</h1>
          <p className="fgai-course-hero__lead">
            Physics, Chemistry, and Biology — built around the NCERT-first approach
            NEET actually rewards. Your AI Teacher prioritizes high-yield topics and
            times every mock like the real exam.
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
            <h2 className="fgai-h2">Built specifically for NEET prep</h2>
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
            <h2 className="fgai-h2">NEET aspirants learning with FutureGrades</h2>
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
                <BookOpen size={16} />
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
