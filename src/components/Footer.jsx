import { useState } from "react";
import {
  Sparkles,
  Instagram,
  Twitter,
  Youtube,
  Linkedin,
  ArrowRight,
} from "lucide-react";
import "./Footer.css";

const columns = [
  {
    title: "Company",
    links: ["About Us", "Careers", "Blog", "Contact"],
  },
  {
    title: "Courses",
    links: ["Board Exams", "NEET Preparation", "JEE Preparation", "English Speaking"],
  },
  {
    title: "AI Features",
    links: ["AI Teacher", "AI Mock Tests", "Study Planner", "Performance Analytics"],
  },
  {
    title: "Support",
    links: ["Pricing", "Help Center", "FAQ", "Privacy Policy", "Terms & Conditions"],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer id="footer" className="fgai-footer">
      <div className="fgai-container">
        <div className="fgai-footer__top">
          <div className="fgai-footer__brand">
            <span className="fgai-nav__logo">
              <span className="fgai-nav__logo-icon">
                <Sparkles size={18} />
              </span>
              FutureGrades
            </span>
            <p className="fgai-footer__tagline">
              Your personal AI Teacher for Board Exams, NEET, JEE, and English Speaking.
            </p>
            <div className="fgai-footer__socials">
              <a href="#instagram" aria-label="Instagram">
                <Instagram size={17} />
              </a>
              <a href="#twitter" aria-label="Twitter">
                <Twitter size={17} />
              </a>
              <a href="#youtube" aria-label="YouTube">
                <Youtube size={17} />
              </a>
              <a href="#linkedin" aria-label="LinkedIn">
                <Linkedin size={17} />
              </a>
            </div>
          </div>

          <div className="fgai-footer__columns">
            {columns.map((col) => (
              <div key={col.title} className="fgai-footer__column">
                <h4>{col.title}</h4>
                <ul>
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="fgai-footer__newsletter">
            <h4>Stay in the loop</h4>
            <p>Get study tips and product updates in your inbox.</p>
            <form onSubmit={handleSubmit} className="fgai-footer__form">
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <button type="submit" aria-label="Subscribe">
                <ArrowRight size={16} />
              </button>
            </form>
            {subscribed && <span className="fgai-footer__success">You're subscribed!</span>}
          </div>
        </div>

        <div className="fgai-footer__bottom">
          <span>© {new Date().getFullYear()} FutureGrades. All rights reserved.</span>
          <div className="fgai-footer__legal">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
