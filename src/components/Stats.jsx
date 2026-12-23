import { useState } from "react";

const initial = [
  { icon: "👥", label: "Happy writers", value: 0, step: "+128" },
  { icon: "📝", label: "Notes created", value: 0, step: "+4.2k" },
  { icon: "⚡", label: "Avg. load time", value: 0, step: "-98%" },
  { icon: "🌍", label: "Countries served", value: 0, step: "+63" },
];

function Stat({ icon, label, value, step }) {
  const [count, setCount] = useState(value);
  return (
    <div className="stat">
      <div className="stat-icon">{icon}</div>
      <div className="stat-value">{count}</div>
      <div className="stat-label">{label} — tap to {step}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="section stats-section" id="stats">
      <div className="container">
        <span className="eyebrow gradient-text">Interactive</span>
        <h2 className="title">Loved by thousands of writers.</h2>
        <p className="lede">Tap any card to watch the number grow. Pure React state, no frameworks required.</p>

        <div className="panel-grid">
          {initial.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>

        <p className="toggle-hint">💡 Tip: every stat is its own piece of local state managed with useState.</p>
      </div>
    </section>
  );
}
