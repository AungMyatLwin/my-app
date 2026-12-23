import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null); // null | success | error
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setStatus("error");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setStatus("error");
      return;
    }
    // Mock submission — in a real app this would POST to an API.
    setSent(true);
    setTimeout(() => {
      setStatus(null);
      setName(""); setEmail(""); setMessage("");
    }, 3500);
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <span className="eyebrow gradient-text">Contact</span>
        <h2 className="title">Ready to write better?</h2>
        <p className="lede">Drop us a line and we'll get you set up with Lumen in under two minutes.</p>

        <div className="cta-card">
          <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)" }}>Start your free trial</h2>
          <p>No credit card required. Cancel anytime.</p>

          {sent ? (
            <div className="form-status" style={{ color: "#fff" }}>✅ Thanks! We'll be in touch shortly.</div>
          ) : (
            <form onSubmit={handleSubmit} className="row">
              <input
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="btn btn-primary" type="submit">Sign up</button>
            </form>
          )}

          {!sent && status === "error" && (
            <div className="form-status gradient-text">Please fill in your name and a valid email.</div>
          )}
        </div>
      </div>
    </section>
  );
}
