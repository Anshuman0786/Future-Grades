import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn } from "lucide-react";
import Layout from "../components/Layout.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import "./Auth.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    login(email.split("@")[0], email);
    navigate(location.state?.redirectTo || "/", { replace: true });
  };

  return (
    <Layout>
      <div className="fgai-auth">
        <div className="fgai-blob fgai-hero__blob-a" />
        <div className="fgai-auth__card fgai-card">
          <div className="fgai-auth__head">
            <span className="fgai-eyebrow">Welcome Back</span>
            <h1>Log in to FutureGrades</h1>
            <p>Pick up right where your AI Teacher left off.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="fgai-auth__field">
              <label htmlFor="login-email">Email</label>
              <div className="fgai-auth__input">
                <Mail size={16} />
                <input
                  id="login-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
            </div>

            <div className="fgai-auth__field">
              <label htmlFor="login-password">Password</label>
              <div className="fgai-auth__input">
                <Lock size={16} />
                <input
                  id="login-password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="fgai-btn fgai-btn-primary fgai-btn-block fgai-auth__submit">
              <LogIn size={16} />
              Log In
            </button>
          </form>

          <div className="fgai-auth__switch">
            New to FutureGrades? <Link to="/signup">Create an account</Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
