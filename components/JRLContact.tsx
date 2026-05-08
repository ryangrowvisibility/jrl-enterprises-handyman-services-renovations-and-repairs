"use client";

export default function JRLContact() {
  return (
    <section
      id="contact"
      style={{ background: "#110606", padding: "5rem 0", borderTop: "2px solid #c9a227" }}
      aria-labelledby="contact-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "3rem" }} className="lg:grid-cols-2">
          {/* Left — phone card hero */}
          <div>
            <div className="label-tag mb-4">Contact</div>
            <h2
              id="contact-heading"
              className="font-display"
              style={{ fontSize: "clamp(2rem, 5vw, 4rem)", color: "#f5f0e8", lineHeight: 0.92, marginBottom: "1.5rem" }}
            >
              Call John.<br />
              <span style={{ color: "#c9a227" }}>Any Time.</span>
            </h2>

            <p className="font-body" style={{ fontSize: "1rem", lineHeight: 1.75, color: "#8a6060", maxWidth: "44ch", marginBottom: "2.5rem" }}>
              24/7 availability means now is a fine time to call — whether you have an active leak, a repair that&rsquo;s been on your list, or a question about a job you want quoted.
            </p>

            {/* Oversized phone number */}
            <a
              href="tel:6477160133"
              className="font-display"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                color: "#c9a227",
                textDecoration: "none",
                lineHeight: 0.95,
                display: "block",
                marginBottom: "0.75rem",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#e0b84a")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#c9a227")}
              aria-label="Call JRL Enterprises at 647-716-0133"
            >
              647-716-0133
            </a>
            <div className="font-body" style={{ fontSize: "0.8rem", color: "#8a6060", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "2rem" }}>
              John — Owner · Available 24 Hours · 7 Days a Week
            </div>

            <a href="tel:6477160133" className="btn-brass">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 12 19.79 19.79 0 011 3.18 2 2 0 013 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              Call Now — 24/7
            </a>
          </div>

          {/* Right info grid */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {[
              { label: "Availability", value: "24 Hours · 7 Days a Week" },
              { label: "Service Area", value: "Toronto & Greater Toronto Area" },
              { label: "Services", value: "Plumbing · Drain Repair · Handyman · Small Renovations" },
              { label: "Specialty", value: "One-visit repairs — John brings the parts" },
              { label: "Rating", value: "5★ Google Rating" },
            ].map(({ label, value }, i, arr) => (
              <div
                key={label}
                style={{
                  padding: "1.5rem",
                  borderBottom: i < arr.length - 1 ? "1px solid rgba(201,162,39,0.1)" : undefined,
                  background: i % 2 === 0 ? "#1a0a0a" : "#110606",
                  display: "grid",
                  gridTemplateColumns: "1fr 2fr",
                  gap: "1rem",
                  alignItems: "start",
                }}
              >
                <div className="font-body" style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#c9a227", paddingTop: "2px" }}>
                  {label}
                </div>
                <div className="font-body" style={{ fontSize: "0.9rem", color: "#f5f0e8", fontWeight: 600, lineHeight: 1.4 }}>
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
