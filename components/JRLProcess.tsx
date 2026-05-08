const steps = [
  {
    num: "01",
    title: "Call Any Time",
    desc: "JRL Enterprises is available 24 hours a day, 7 days a week. Call 647-716-0133 at any hour — whether it's a leaking kitchen drain at 2 PM or a plumbing emergency at 2 AM. John answers directly and assesses whether the job can be handled right away or scheduled at your earliest convenience.",
    highlight: "24 hours, any day",
  },
  {
    num: "02",
    title: "Describe the Problem",
    desc: "John asks clear questions to understand the issue before arriving. This is how he determines which parts and tools to bring — so when he shows up, he's prepared to resolve the problem in that visit rather than diagnosing and scheduling a follow-up to source materials.",
    highlight: "Diagnosed before arrival",
  },
  {
    num: "03",
    title: "John Shows Up Prepared",
    desc: "The defining difference with JRL is that John arrives with the right parts. His experience across plumbing and handyman work means he can accurately anticipate what a described problem typically requires. Clients consistently note that the part was already in the truck — no hardware store runs, no return visits.",
    highlight: "Parts already in the truck",
  },
  {
    num: "04",
    title: "One-Visit Resolution",
    desc: "For the large majority of plumbing and handyman calls, the job is completed in the same visit. John works efficiently and cleanly, closing out the repair completely before leaving the property. You're not left with a partially-done job waiting for a follow-up appointment.",
    highlight: "Completed same visit",
  },
  {
    num: "05",
    title: "Site Left Clean",
    desc: "Before the call is done, John walks through the work with you. Connections are checked, the repair area is cleaned up, and you can confirm the issue is resolved before he leaves. Work isn't considered finished until you're satisfied.",
    highlight: "Confirmed before leaving",
  },
];

export default function JRLProcess() {
  return (
    <section
      id="process"
      style={{ background: "#1a0a0a", padding: "5rem 0", borderTop: "1px solid rgba(201,162,39,0.15)" }}
      aria-labelledby="process-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
        <div style={{ marginBottom: "3rem" }}>
          <div className="label-tag mb-4">Process</div>
          <h2
            id="process-heading"
            className="font-display"
            style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)", color: "#f5f0e8", lineHeight: 0.92 }}
          >
            How John<br />
            <span style={{ color: "#c9a227" }}>Works</span>
          </h2>
        </div>

        <hr className="rule-brass mb-10" />

        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {steps.map((step, i) => (
            <div
              key={step.num}
              style={{
                display: "grid",
                gridTemplateColumns: "3.5rem 1fr",
                gap: "2rem",
                padding: "2rem 0",
                borderBottom: i < steps.length - 1 ? "1px solid rgba(201,162,39,0.1)" : undefined,
                alignItems: "start",
              }}
              className="md:grid-cols-[3.5rem_1fr_2fr]"
            >
              <div
                className="font-display"
                style={{ fontSize: "1.1rem", color: "rgba(201,162,39,0.35)", lineHeight: 1, paddingTop: "0.4rem" }}
              >
                {step.num}
              </div>
              <div>
                <h3 className="font-display" style={{ fontSize: "1.1rem", color: "#f5f0e8", lineHeight: 1.15, marginBottom: "0.5rem" }}>
                  {step.title}
                </h3>
                <span
                  className="font-body"
                  style={{
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#c9a227",
                    background: "rgba(201,162,39,0.1)",
                    padding: "0.2rem 0.5rem",
                    display: "inline-block",
                  }}
                >
                  {step.highlight}
                </span>
              </div>
              <p className="font-body" style={{ fontSize: "0.9rem", lineHeight: 1.8, color: "#8a6060" }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
