import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Compass } from "lucide-react";
import useRequireAuth from "../hooks/useRequireAuth.js";
import "./CTABanner.css";

export default function CTABanner() {
  const navigate = useNavigate();
  const requireAuth = useRequireAuth();

  return (
    <section className="fgai-cta">
      <div className="fgai-blob fgai-cta__blob-a" />
      <div className="fgai-blob fgai-cta__blob-b" />
      <div className="fgai-container fgai-cta__inner">
        <h2 className="fgai-cta__title">
          Start Learning Smarter with Your Personal AI Teacher.
        </h2>
        <p className="fgai-cta__subtitle">
          Join thousands of students already learning faster with FutureGrades AI.
        </p>
        <div className="fgai-cta__actions">
          <button
            type="button"
            className="fgai-btn fgai-btn-primary fgai-cta__btn-light"
            onClick={() => requireAuth(() => navigate("/courses"), "/courses")}
          >
            Start Free
            <ArrowRight size={16} />
          </button>
          <Link to="/courses" className="fgai-btn fgai-cta__btn-outline">
            <Compass size={16} />
            Explore Courses
          </Link>
        </div>
      </div>
    </section>
  );
}
