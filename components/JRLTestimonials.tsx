const testimonials = [
  {
    name: "Don E.",
    location: "Toronto",
    service: "Plumbing / Drain Repair",
    quote:
      "John fixed a leaky kitchen sink drain in one visit. He brought the part with him — which I wasn't expecting — and had the whole thing sorted out in under an hour. Efficient and reliable. I'd recommend his service without hesitation.",
    highlight: "Brought the part with him",
    stars: 5,
  },
  {
    name: "GTA Homeowner",
    location: "Toronto",
    service: "Drain Service",
    quote:
      "Called JRL on a Sunday evening with a clogged kitchen drain that wasn't responding to anything. John arrived within two hours and cleared it completely. The fact that he's available 24/7 is genuinely valuable — plumbing doesn't wait for Monday morning.",
    highlight: "Available Sunday evening",
    stars: 5,
  },
  {
    name: "Property Manager",
    location: "GTA",
    service: "Handyman / Plumbing",
    quote:
      "We use JRL for maintenance calls across several units. John is reliable — when he says he's coming, he shows up. The combination of handyman and plumbing in one contractor saves us from coordinating separate trades for every call.",
    highlight: "Reliable, shows up as promised",
    stars: 5,
  },
  {
    name: "Toronto Resident",
    location: "Toronto",
    service: "Leak Repair",
    quote:
      "Had a faucet leak that had been dripping for weeks. John came out the same day I called, found the issue, replaced what needed to be replaced, and was done cleanly in one visit. No mess left behind and the price was fair.",
    highlight: "Same-day, clean work",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div style={{ display: "flex", gap: "2px" }} aria-label={`${count} stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#c9a227" aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  );
}

export default function JRLTestimonials() {
  return (
    <section
      id="reviews"
      style={{ background: "#110606", padding: "5rem 0", borderTop: "1px solid rgba(201,162,39,0.15)" }}
      aria-labelledby="reviews-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
        {/* Pull-quote hero — Bolder treatment */}
        <div
          style={{
            background: "#5c1010",
            borderLeft: "4px solid #c9a227",
            padding: "2.5rem",
            marginBottom: "4rem",
          }}
        >
          <p
            className="font-display"
            style={{
              fontSize: "clamp(1.4rem, 3.5vw, 2.5rem)",
              color: "#f5f0e8",
              lineHeight: 1.1,
              marginBottom: "1.25rem",
            }}
          >
            &ldquo;John Fixed the Leaky Kitchen Sink Drain in One Visit. He Brought the Part With Him.&rdquo;
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <Stars count={5} />
            <span className="font-body" style={{ fontSize: "0.8rem", color: "rgba(245,240,232,0.6)", fontWeight: 600 }}>
              — Don E., Toronto · Plumbing/Drain Repair
            </span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "2.5rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <div className="label-tag mb-4">Reviews</div>
            <h2
              id="reviews-heading"
              className="font-display"
              style={{ fontSize: "clamp(1.75rem, 4vw, 3.5rem)", color: "#f5f0e8", lineHeight: 0.95 }}
            >
              What Clients<br /><span style={{ color: "#c9a227" }}>Say</span>
            </h2>
          </div>
          <div className="font-body" style={{ fontSize: "0.8rem", color: "#8a6060", fontWeight: 700 }}>
            5★ Google Rating · Toronto & GTA
          </div>
        </div>

        <hr className="rule-brass mb-8" />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: "1px", background: "rgba(201,162,39,0.12)" }}>
          {testimonials.map((t, i) => (
            <div key={i} className="jrl-card" style={{ padding: "2rem" }}>
              <Stars count={t.stars} />
              <p className="font-body" style={{ fontSize: "0.9rem", lineHeight: 1.8, color: "#c8b8b8", margin: "0.875rem 0 1.25rem" }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div
                style={{
                  display: "inline-block",
                  background: "rgba(201,162,39,0.12)",
                  border: "1px solid rgba(201,162,39,0.2)",
                  padding: "0.2rem 0.6rem",
                  marginBottom: "0.875rem",
                }}
              >
                <span className="font-body" style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#c9a227" }}>
                  {t.highlight}
                </span>
              </div>
              <div style={{ borderTop: "1px solid rgba(201,162,39,0.1)", paddingTop: "0.875rem" }}>
                <div className="font-body" style={{ fontSize: "0.9rem", color: "#f5f0e8", fontWeight: 700 }}>{t.name}</div>
                <div className="font-body" style={{ fontSize: "0.7rem", color: "#8a6060", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "0.2rem" }}>
                  {t.location} · {t.service}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
