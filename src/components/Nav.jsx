import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import "./Nav.css";

const links = [
  { label: "Home", to: "/" },
  { label: "Courses", to: "/courses" },
  { label: "AI Features", to: "/ai-features" },
  { label: "Pricing", to: "/pricing" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fgai-nav ${scrolled ? "fgai-nav--scrolled" : ""}`}>
      <div className="fgai-container fgai-nav__inner">
        <Link to="/" className="fgai-nav__logo">
          <span className="fgai-nav__logo-icon">
            <Sparkles size={18} />
          </span>
          FutureGrades
        </Link>

        <nav className="fgai-nav__links">
          {links.map((link) => (
            <Link key={link.label} to={link.to} className="fgai-nav__link">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="fgai-nav__actions">
          {isAuthenticated ? (
            <Link to="/dashboard" className="fgai-btn fgai-btn-primary fgai-btn-sm">
              Start Learning
            </Link>
          ) : (
            <>
              <Link to="/login" className="fgai-btn fgai-btn-ghost fgai-btn-sm">
                Login
              </Link>
              <Link to="/signup" className="fgai-btn fgai-btn-primary fgai-btn-sm">
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          className="fgai-nav__burger"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="fgai-nav__mobile">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="fgai-nav__mobile-link"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="fgai-nav__mobile-actions">
            {isAuthenticated ? (
              <Link to="/dashboard" className="fgai-btn fgai-btn-primary fgai-btn-block">
                Start Learning
              </Link>
            ) : (
              <>
                <Link to="/login" className="fgai-btn fgai-btn-secondary fgai-btn-block">
                  Login
                </Link>
                <Link to="/signup" className="fgai-btn fgai-btn-primary fgai-btn-block">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
