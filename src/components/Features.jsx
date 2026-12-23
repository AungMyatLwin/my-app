const features = [
  { icon: "🚀", title: "Blazing fast", body: "Built on a lean editor engine so typing feels instant, with zero lag." },
  { icon: "🔒", title: "Private by design", body: "End-to-end encryption keeps your thoughts yours. Not even we can read them." },
  { icon: "🧩", title: "Smart folders", body: "AI groups and tags your notes automatically as you write." },
  { icon: "🌙", title: "Dark & light themes", body: "Easy on the eyes anywhere, day or night. Switch anytime." },
  { icon: "📱", title: "Everywhere", body: "Seamless sync across phone, tablet and desktop in real time." },
  { icon: "🎨", title: "Beautiful writing", body: "A calm canvas that lets your words take center stage." },
];

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <span className="eyebrow gradient-text">Why Lumen</span>
        <h2 className="title">Everything you need to write well.</h2>
        <p className="lede">Six reasons teams and thinkers pick Lumen over the rest — no bloat, just focused tools that feel like magic.</p>

        <div className="features-grid">
          {features.map((f) => (
            <article key={f.title} className="feature">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
