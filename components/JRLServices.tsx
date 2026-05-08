const services = [
  {
    num: "01",
    title: "Plumbing Repairs",
    desc: "Leak repair, drain unclogging, pipe joint sealing, faucet replacement, and fixture installation across Toronto and the GTA. John's plumbing approach is diagnostic first — he identifies the actual source rather than patching around it. Clients note he arrives with the relevant parts already in the truck, which means most repairs are completed in a single visit without a return trip to source parts.",
    tags: ["Leak Repair", "Faucet Installation", "Pipe Joints", "Drain Issues"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.75" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
  },
  {
    num: "02",
    title: "Drain Service",
    desc: "Slow drains, backed-up kitchen sinks, clogged bathroom drains, and main-line blockages are handled directly. John carries the tools to clear most residential drain obstructions on the spot — whether it's a simple fixture blockage or a deeper line issue. Fast, clean, and resolved in one call.",
    tags: ["Unclogging", "Slow Drains", "Kitchen Sink", "Bathroom Drains"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.75" aria-hidden="true">
        <path d="M20 17.58A5 5 0 0018 8h-1.26A8 8 0 104 16.25"/>
        <line x1="8" y1="16" x2="8.01" y2="16"/>
        <line x1="8" y1="20" x2="8.01" y2="20"/>
        <line x1="12" y1="18" x2="12.01" y2="18"/>
        <line x1="12" y1="22" x2="12.01" y2="22"/>
        <line x1="16" y1="16" x2="16.01" y2="16"/>
        <line x1="16" y1="20" x2="16.01" y2="20"/>
      </svg>
    ),
  },
  {
    num: "03",
    title: "Handyman Repairs",
    desc: "Home repairs that fall outside a single trade — door hardware, drywall patching, cabinet adjustments, small carpentry, weatherstripping, and general property upkeep. JRL handles the mixed-discipline jobs that homeowners and property managers need addressed without scheduling three separate contractors.",
    tags: ["Door Hardware", "Drywall", "Cabinet Repairs", "Property Upkeep"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.75" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
  },
  {
    num: "04",
    title: "Small Renovations",
    desc: "Bathroom fixture upgrades, kitchen modifications, laundry room work, and other smaller-scale renovation tasks that require a capable handyman with plumbing knowledge. JRL brings both skill sets to renovation jobs that touch mechanical systems — no gap between the carpentry and the plumbing connections.",
    tags: ["Fixture Upgrades", "Bathroom Work", "Kitchen Modifications"],
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="1.75" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M3 9h18M9 21V9"/>
      </svg>
    ),
  },
];

export default function JRLServices() {
  return (
    <section
      id="services"
      style={{ background: "#110606", padding: "5rem 0", borderTop: "1px solid rgba(201,162,39,0.15)" }}
      aria-labelledby="services-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "3rem", flexWrap: "wrap", gap: "2rem" }}>
          <div>
            <div className="label-tag mb-4">Services</div>
            <h2
              id="services-heading"
              className="font-display"
              style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)", color: "#f5f0e8", lineHeight: 0.92 }}
            >
              What John<br />
              <span style={{ color: "#c9a227" }}>Fixes</span>
            </h2>
          </div>
          <p className="font-body" style={{ fontSize: "0.9rem", color: "#8a6060", maxWidth: "38ch", lineHeight: 1.75 }}>
            Four disciplines, one truck. Plumbing-first with handyman depth. Available every hour, every day across Toronto and the GTA.
          </p>
        </div>

        <hr className="rule-brass mb-10" />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: "1px", background: "rgba(201,162,39,0.12)" }}>
          {services.map((s) => (
            <div key={s.num} className="jrl-card" style={{ padding: "2.25rem" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
                <div style={{
                  width: "52px", height: "52px",
                  background: "rgba(92, 16, 16, 0.6)",
                  border: "1px solid rgba(201,162,39,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}>
                  {s.icon}
                </div>
                <span className="font-display" style={{ fontSize: "0.85rem", color: "rgba(201,162,39,0.3)" }}>{s.num}</span>
              </div>
              <h3 className="font-display" style={{ fontSize: "1.35rem", color: "#f5f0e8", marginBottom: "0.875rem", lineHeight: 1.1 }}>
                {s.title}
              </h3>
              <p className="font-body" style={{ fontSize: "0.875rem", lineHeight: 1.8, color: "#8a6060", marginBottom: "1.25rem" }}>
                {s.desc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-body"
                    style={{
                      fontSize: "0.62rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "#c9a227",
                      border: "1px solid rgba(201,162,39,0.2)",
                      padding: "0.2rem 0.5rem",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
