import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { User, Mail, Lock, Sparkles } from "lucide-react";
import Layout from "../components/Layout.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import "./Auth.css";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    signup(name, email);
    navigate(location.state?.redirectTo || "/", { replace: true });
  };

  return (
    <Layout>
      <div className="fgai-auth">
        <div className="fgai-blob fgai-hero__blob-b" />
        <div className="fgai-auth__card fgai-card">
          <div className="fgai-auth__head">
            <span className="fgai-eyebrow">
              <Sparkles size={14} />
              Get Started Free
            </span>
            <h1>Create your account</h1>
            <p>Meet your personal AI Teacher in under a minute.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="fgai-auth__field">
              <label htmlFor="signup-name">Name</label>
              <div className="fgai-auth__input">
                <User size={16} />
                <input
                  id="signup-name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </div>
            </div>

            <div className="fgai-auth__field">
              <label htmlFor="signup-email">Email</label>
              <div className="fgai-auth__input">
                <Mail size={16} />
                <input
                  id="signup-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
            </div>

            <div className="fgai-auth__field">
              <label htmlFor="signup-password">Password</label>
              <div className="fgai-auth__input">
                <Lock size={16} />
                <input
                  id="signup-password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="fgai-btn fgai-btn-primary fgai-btn-block fgai-auth__submit">
              Start Learning Free
            </button>
          </form>

          <div className="fgai-auth__switch">
            Already have an account? <Link to="/login">Log in</Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
