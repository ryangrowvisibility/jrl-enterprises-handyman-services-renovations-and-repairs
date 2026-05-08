import Image from "next/image";

export default function JRLHero() {
  return (
    <section
      style={{
        background: "#1a0a0a",
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingTop: "6rem",
        paddingBottom: "5rem",
        position: "relative",
        overflow: "hidden",
      }}
      aria-label="Hero"
    >
      {/* Oxblood background block — bolder spatial drama */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "40%",
          height: "100%",
          background: "#5c1010",
          clipPath: "polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)",
        }}
      />

      {/* Photo placement in right column */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: 0,
          width: "40%",
          height: "55%",
          transform: "translateY(-50%)",
          zIndex: 2,
        }}
      >
        <Image
          src="/images/photo1.jpg"
          alt="JRL Enterprises — John's plumbing and handyman work in the GTA"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority
        />
        {/* Overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #1a0a0a 0%, transparent 30%)", zIndex: 1 }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(92, 16, 16, 0.35)", zIndex: 1 }} />
      </div>

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem",
          width: "100%",
          position: "relative",
          zIndex: 10,
        }}
      >
        <div style={{ maxWidth: "60%" }} className="w-full lg:max-w-[60%]">
          {/* Label + 24/7 */}
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "2rem", alignItems: "center" }}>
            <div className="badge-247">24/7 Available</div>
            <div className="label-tag">Toronto & GTA</div>
          </div>

          {/* Bolder massive headline */}
          <h1
            className="font-display"
            style={{
              fontSize: "clamp(3rem, 8vw, 7.5rem)",
              lineHeight: 0.92,
              color: "#f5f0e8",
              marginBottom: "1.75rem",
            }}
          >
            John Shows<br />
            Up With<br />
            <span style={{ color: "#c9a227" }}>The Right<br />Parts.</span>
          </h1>

          <hr className="rule-brass" style={{ width: "5rem", marginBottom: "1.75rem" }} />

          <p
            className="font-body"
            style={{
              fontSize: "1.15rem",
              lineHeight: 1.75,
              color: "#c8b8b8",
              maxWidth: "46ch",
              marginBottom: "2.5rem",
            }}
          >
            JRL Enterprises handles plumbing repairs, drain issues, and handyman work across Toronto and the GTA — available 24 hours a day. John diagnoses the problem, brings what&rsquo;s needed, and fixes it in one visit. No callbacks. No running to the hardware store. Done.
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a href="tel:6477160133" className="btn-brass">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 12 19.79 19.79 0 011 3.18 2 2 0 013 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              Call John Now
            </a>
            <a href="#services" className="btn-outline-cream">
              View Services
            </a>
          </div>

          {/* Trust strip */}
          <div
            style={{
              display: "flex",
              gap: "2.5rem",
              marginTop: "3rem",
              flexWrap: "wrap",
            }}
          >
            {[
              { val: "24/7", sub: "Always available" },
              { val: "5★", sub: "Google rating" },
              { val: "GTA-wide", sub: "Service area" },
            ].map(({ val, sub }) => (
              <div key={val}>
                <div className="font-display" style={{ fontSize: "1.75rem", color: "#c9a227", lineHeight: 1 }}>{val}</div>
                <div className="font-body" style={{ fontSize: "0.7rem", color: "#8a6060", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "0.25rem" }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
