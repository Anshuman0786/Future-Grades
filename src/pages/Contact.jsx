import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Layout from "../components/Layout.jsx";
import "./Auth.css";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Layout>
      <section className="fgai-section">
        <div className="fgai-container">
          <div className="fgai-section-head">
            <span className="fgai-eyebrow">Contact</span>
            <h2 className="fgai-h2">We'd love to hear from you</h2>
            <p className="fgai-h2-sub">
              Questions about courses, pricing, or partnerships — reach out any
              time.
            </p>
          </div>

          <div className="fgai-contact">
            <form
              className="fgai-contact__form fgai-card"
              onSubmit={handleSubmit}
            >
              <div className="fgai-auth__field">
                <label htmlFor="contact-name">Name</label>
                <div className="fgai-auth__input">
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="fgai-auth__field">
                <label htmlFor="contact-email">Email</label>
                <div className="fgai-auth__input">
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="fgai-auth__field">
                <label htmlFor="contact-message">Message</label>
                <div className="fgai-auth__input fgai-contact__textarea">
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="How can we help?"
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="fgai-btn fgai-btn-primary fgai-btn-block"
              >
                <Send size={16} />
                Send Message
              </button>

              {sent && (
                <p className="fgai-contact__success">
                  Thanks — we'll get back to you within 1 business day.
                </p>
              )}
            </form>

            <div className="fgai-contact__info">
              <div className="fgai-contact__info-item fgai-glass">
                <Mail size={18} />
                <div>
                  <span>Email</span>
                  <strong>support@futuregrades.ai</strong>
                </div>
              </div>
              <div className="fgai-contact__info-item fgai-glass">
                <Phone size={18} />
                <div>
                  <span>Phone</span>
                  <strong>+91 98765 43210</strong>
                </div>
              </div>
              <div className="fgai-contact__info-item fgai-glass">
                <MapPin size={18} />
                <div>
                  <span>Office</span>
                  <strong>Kanpur,Uttar Pradesh, India</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
