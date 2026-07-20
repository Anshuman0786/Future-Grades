import { Link } from "react-router-dom";
import { Sparkles, BookOpen, ClipboardList, LineChart } from "lucide-react";
import Layout from "../components/Layout.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const quickLinks = [
  { icon: BookOpen, label: "Continue Learning", to: "/courses" },
  { icon: ClipboardList, label: "Take a Mock Test", to: "/ai-features" },
  { icon: LineChart, label: "View Pricing Plans", to: "/pricing" },
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <Layout>
      <section className="fgai-section" style={{ minHeight: "60vh" }}>
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">
              <Sparkles size={14} />
              Dashboard
            </span>
            <h2 className="fgai-h2">Welcome back{user?.name ? `, ${user.name}` : ""}</h2>
            <p className="fgai-h2-sub">
              This is a placeholder dashboard — your real student dashboard lives
              elsewhere. Here's where you'd pick up your AI Teacher session.
            </p>
          </div>

          <div className="fgai-grid fgai-grid-3">
            {quickLinks.map((item) => (
              <Link key={item.label} to={item.to} className="fgai-card" style={{ padding: "26px", display: "flex", alignItems: "center", gap: "14px" }}>
                <span
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "var(--gradient-brand-soft)",
                    color: "var(--grad-purple)",
                    flexShrink: 0,
                  }}
                >
                  <item.icon size={20} />
                </span>
                <span style={{ fontWeight: 700, fontSize: "14.5px" }}>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
