import { useEffect, useRef, useState } from "react";

const PHRASES = [
  "Capture ideas before they fade.",
  "Write faster. Think clearer.",
  "Your notes, beautifully organized.",
];

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [current, setCurrent] = useState("");
  const timerRef = useRef(null);

  useEffect(() => {
    const target = PHRASES[phraseIndex];
    let i = 0;
    setCurrent("");

    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      i += 1;
      if (i <= target.length) {
        setCurrent(target.slice(0, i));
      } else {
        clearInterval(timerRef.current);
      }
    }, 60);

    return () => clearInterval(timerRef.current);
  }, [phraseIndex]);

  useEffect(() => {
    const pause = () => {
      timerRef.current = setInterval(() => {
        setPhraseIndex(p => (p + 1) % PHRASES.length);
      }, 2400);
    };
    pause();
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <section className="hero" id="home">
      <span className="orb a" />
      <span className="orb b" />
      <div className="container hero-grid">
        <div>
          <span className="eyebrow gradient-text">✨ Introducing Lumen</span>
          <h1>The notes app that <span className="gradient-text">just gets it.</span></h1>
          <p className="type-wrap">
            <span className="type-text">{current}</span>
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">Get started free →</a>
            <a href="#features" className="btn btn-ghost">See how it works</a>
          </div>
        </div>

        <div className="hero-card">
          <div className="mock-line accent" style={{ width: "70%" }} />
          <div className="mock-line" style={{ width: "95%" }} />
          <div className="mock-line" style={{ width: "60%" }} />
          <div style={{ marginTop: 20 }}>
            <span className="mock-chip">📝 Markdown support</span>
            <span className="mock-chip">⚡ Instant search</span>
            <span className="mock-chip">☁️ Sync everywhere</span>
          </div>
        </div>
      </div>
    </section>
  );
}
