import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../data/faqs.js";
import "./FAQ.css";

export default function FAQ() {
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null);

  return (
    <section id="faq" className="fgai-section">
      <div className="fgai-container">
        <div className="fgai-section-head">
          <span className="fgai-eyebrow">FAQ</span>
          <h2 className="fgai-h2">Questions? We've got answers</h2>
          <p className="fgai-h2-sub">
            Everything you need to know about the AI Teacher, courses, and pricing.
          </p>
        </div>

        <div className="fgai-faq">
          {faqs.map((faq) => {
            const isOpen = faq.id === openId;
            return (
              <div className={`fgai-faq__item ${isOpen ? "fgai-faq__item--open" : ""}`} key={faq.id}>
                <button
                  className="fgai-faq__question"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                >
                  <span>
                    <span className="fgai-faq__category">{faq.category}</span>
                    {faq.question}
                  </span>
                  <ChevronDown className="fgai-faq__chevron" size={18} />
                </button>
                <div className="fgai-faq__answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
