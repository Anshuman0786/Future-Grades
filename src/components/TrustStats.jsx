import { useEffect, useRef, useState } from "react";
import useReveal from "../hooks/useReveal.js";
import "./TrustStats.css";

const stats = [
  { id: 1, value: 250000, suffix: "+", label: "Students Learning" },
  { id: 2, value: 12000000, suffix: "+", label: "Questions Solved" },
  { id: 3, value: 4500000, suffix: "+", label: "AI Sessions Completed" },
  { id: 4, value: 94, suffix: "%", label: "Success Rate" },
  { id: 5, value: 40, suffix: "+", label: "Subjects Covered" },
];

function formatValue(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1).replace(/\.0$/, "")}M`;
  if (value >= 1000) return `${Math.round(value / 1000)}K`;
  return `${value}`;
}

function Counter({ value, suffix, active }) {
  const [display, setDisplay] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!active || startedRef.current) return;
    startedRef.current = true;

    const duration = 1500;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }, [active, value]);

  return (
    <span className="fgai-stats__number">
      {value >= 1000 ? formatValue(display) : display}
      {suffix}
    </span>
  );
}

export default function TrustStats() {
  const { ref, inView } = useReveal();

  return (
    <section className="fgai-stats fgai-section--tight" ref={ref}>
      <div className="fgai-container fgai-stats__grid">
        {stats.map((stat) => (
          <div key={stat.id} className="fgai-stats__item">
            <Counter value={stat.value} suffix={stat.suffix} active={inView} />
            <span className="fgai-stats__label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
