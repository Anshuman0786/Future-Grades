import { Link, useNavigate } from "react-router-dom";
import {
  BookOpenCheck,
  ArrowRight,
  Sparkles,
  FileCheck2,
  CalendarCheck,
  ClipboardList,
  Compass,
} from "lucide-react";
import Layout from "../../components/Layout.jsx";
import TestimonialCard from "../../components/TestimonialCard.jsx";
import useRequireAuth from "../../hooks/useRequireAuth.js";
import { programs } from "../../data/programs.js";
import "./CoursePage.css";

const stats = [
  { label: "Boards Covered", value: "3+" },
  { label: "Subjects", value: "15+" },
  { label: "Avg. Score Lift", value: "+18%" },
  { label: "Chapters Mapped", value: "400+" },
];

const syllabus = [
  {
    subject: "CBSE",
    topics: ["Class 6–8 Foundation", "Class 9–10 Core", "Class 11–12 Streams"],
  },
  {
    subject: "ICSE",
    topics: ["Class 6–8 Foundation", "Class 9–10 Core", "Class 11–12 (ISC)"],
  },
  {
    subject: "State Boards",
    topics: ["State-specific syllabi", "Regional exam patterns", "Local language support"],
  },
];

const aiDoes = [
  {
    icon: FileCheck2,
    title: "Curriculum-exact teaching",
    text: "Your AI Teacher follows your exact board's textbook and chapter order — no generic syllabus mismatch.",
  },
  {
    icon: ClipboardList,
    title: "Previous-year question practice",
    text: "Practice sets are built from real past-year board papers, so question style and marking scheme feel familiar.",
  },
  {
    icon: CalendarCheck,
    title: "Board-pattern mock papers",
    text: "Full mock exams follow your board's exact paper pattern and mark distribution, not a generic template.",
  },
  {
    icon: Compass,
    title: "Chapter-by-chapter mastery tracking",
    text: "Every chapter is marked mastered, in-progress, or weak, so revision time goes exactly where it's needed.",
  },
];

const studyPlan = [
  { day: "Day 1–2", focus: "Chapter-wise concept teaching for this week's syllabus block" },
  { day: "Day 3", focus: "Previous-year question practice from that chapter" },
  { day: "Day 4", focus: "AI doubt-solving session on weak sub-topics" },
  { day: "Day 5–6", focus: "Board-pattern mini mock covering the week's chapters" },
  { day: "Day 7", focus: "Auto-generated revision notes + flashcard recall session" },
];

const testimonials = [
  {
    id: "boards-1",
    name: "Ananya Sharma",
    goal: "CBSE Class 12 Boards",
    achievement: "Improved from 78% to 94%",
    rating: 5,
    quote:
      "The AI Teacher explained Organic Chemistry in a way my textbook never could. I finally stopped dreading it.",
  },
  {
    id: "boards-2",
    name: "Aditya Rao",
    goal: "ICSE Class 10 Boards",
    achievement: "Top of class in Mathematics",
    rating: 5,
    quote:
      "The personalized study plan adjusted every week based on my mock test scores. It genuinely felt custom-built.",
  },
];

export default function Boards() {
  const navigate = useNavigate();
  const requireAuth = useRequireAuth();
  const otherTracks = programs.filter((p) => p.id !== "board-exams");

  return (
    <Layout>
      <section className="fgai-section fgai-course-hero">
        <div className="fgai-blob fgai-hero__blob-a" />
        <div className="fgai-container fgai-course-hero__inner">
          <span className="fgai-course-hero__icon">
            <BookOpenCheck size={28} />
          </span>
          <span className="fgai-eyebrow">
            <Sparkles size={14} />
            CBSE · ICSE · State Boards
          </span>
          <h1 className="fgai-h2">Ace your board exams, chapter by chapter</h1>
          <p className="fgai-course-hero__lead">
            Whichever board you're on, your AI Teacher follows your exact curriculum —
            teaching, testing, and revising chapter by chapter until every topic on
            your syllabus is genuinely mastered.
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
            <h2 className="fgai-h2">Every board, mapped end to end</h2>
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
            <h2 className="fgai-h2">Built specifically for board exams</h2>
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
            <h2 className="fgai-h2">Board students learning with FutureGrades</h2>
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
