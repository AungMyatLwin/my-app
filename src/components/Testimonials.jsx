const reviews = [
  { name: "Ava Martinez", role: "Product Designer", initials: "AM", text: "Lumen changed how I take meeting notes. Clean, fast, and it just works." },
  { name: "Noah Chen", role: "Freelance Writer", initials: "NC", text: "The keyboard feel is unmatched. I've written my best drafts here." },
  { name: "Sofia Rossi", role: "Startup Founder", initials: "SR", text: "Syncing across devices is seamless. My team finally shares notes without chaos." },
];

export default function Testimonials() {
  return (
    <section className="section" id="testimonials">
      <div className="container">
        <span className="eyebrow gradient-text">Reviews</span>
        <h2 className="title">People who write, love Lumen.</h2>
        <p className="lede">From solo writers to growing teams — here's what they're saying after switching over.</p>

        <div className="testi-grid">
          {reviews.map((r) => (
            <figure key={r.name} className="testi">
              <div className="stars">★★★★★</div>
              <p className="testi-text">{r.text}</p>
              <figcaption className="testi-meta">
                <span className="avatar">{r.initials}</span>
                <div>
                  <div className="testi-name">{r.name}</div>
                  <div className="testi-role">{r.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
