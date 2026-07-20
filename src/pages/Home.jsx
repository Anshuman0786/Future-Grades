import { useNavigate } from "react-router-dom";
import Nav from "../components/Nav.jsx";
import Hero from "../components/Hero.jsx";
import TrustStats from "../components/TrustStats.jsx";
import ProgramCard from "../components/ProgramCard.jsx";
import FeatureCard from "../components/FeatureCard.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import AIDemoSection from "../components/AIDemoSection.jsx";
import WhyChooseUs from "../components/WhyChooseUs.jsx";
import TestimonialCard from "../components/TestimonialCard.jsx";
import MobileAppPreview from "../components/MobileAppPreview.jsx";
import PricingCard from "../components/PricingCard.jsx";
import FAQ from "../components/FAQ.jsx";
import CTABanner from "../components/CTABanner.jsx";
import Footer from "../components/Footer.jsx";

import { programs } from "../data/programs.js";
import { features } from "../data/features.js";
import { testimonials } from "../data/testimonials.js";
import { pricingPlans } from "../data/pricing.js";
import useRequireAuth from "../hooks/useRequireAuth.js";

import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const requireAuth = useRequireAuth();

  return (
    <div className="fgai-root">
      <Nav />
      <Hero />
      <TrustStats />

      <section id="programs" className="fgai-section">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">Learning Programs</span>
            <h2 className="fgai-h2">One AI Teacher, every exam you're chasing</h2>
            <p className="fgai-h2-sub">
              Choose your goal and your AI Teacher builds the path — from board exams to
              India's toughest entrance tests.
            </p>
          </div>
          <div className="fgai-grid fgai-grid-4">
            {programs.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="fgai-section fgai-section--alt">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">AI Features</span>
            <h2 className="fgai-h2">Everything a great teacher does — on demand</h2>
            <p className="fgai-h2-sub">
              A complete AI-powered toolkit for learning, practicing, and tracking
              progress, all in one place.
            </p>
          </div>
          <div className="fgai-grid fgai-grid-4">
            {features.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />
      <AIDemoSection />
      <WhyChooseUs />

      <section id="testimonials" className="fgai-section">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">Success Stories</span>
            <h2 className="fgai-h2">Students who leveled up with FutureGrades</h2>
            <p className="fgai-h2-sub">
              Real goals, real progress — powered by a teacher that's always available.
            </p>
          </div>
          <div className="fgai-testimonials-row">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <MobileAppPreview />

      <section id="pricing" className="fgai-section fgai-section--alt">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">Pricing</span>
            <h2 className="fgai-h2">Simple plans, built to fit your prep</h2>
            <p className="fgai-h2-sub">
              Start free, upgrade whenever you're ready for the full AI Teacher
              experience.
            </p>
          </div>
          <div className="fgai-grid fgai-grid-3 fgai-pricing-grid">
            {pricingPlans.map((plan) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                onSelect={() => requireAuth(() => navigate("/pricing"), "/pricing")}
              />
            ))}
          </div>
        </div>
      </section>

      <FAQ />
      <CTABanner />
      <Footer />
    </div>
  );
}
