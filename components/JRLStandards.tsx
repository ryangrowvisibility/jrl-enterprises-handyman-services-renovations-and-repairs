export default function JRLStandards() {
  return (
    <section
      style={{ background: "#5c1010", padding: "5rem 0" }}
      aria-labelledby="standards-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "3rem" }} className="lg:grid-cols-[2fr_3fr]">
          <div>
            <div className="label-tag mb-6" style={{ borderColor: "rgba(201,162,39,0.5)", color: "#c9a227" }}>
              The Approach
            </div>
            <h2
              id="standards-heading"
              className="font-display"
              style={{ fontSize: "clamp(2rem, 5vw, 4rem)", color: "#f5f0e8", lineHeight: 0.92, marginBottom: "2rem" }}
            >
              Prepared.<br />
              Efficient.<br />
              <span style={{ color: "#c9a227" }}>Done Once.</span>
            </h2>
            <hr style={{ border: "none", borderTop: "2px solid rgba(201,162,39,0.4)", width: "4rem" }} />
          </div>

          <div>
            <p className="font-body" style={{ fontSize: "1.1rem", lineHeight: 1.8, color: "rgba(245,240,232,0.85)", marginBottom: "1.5rem" }}>
              The thing that sets John apart isn&rsquo;t the 24/7 availability — though that matters when you have a leak at midnight. It&rsquo;s the preparation. Before he leaves for a call, he already has a read on the problem and the components it likely requires are already in the truck.
            </p>
            <p className="font-body" style={{ fontSize: "0.95rem", lineHeight: 1.8, color: "rgba(245,240,232,0.65)", marginBottom: "1.5rem" }}>
              For the homeowner, this translates to a single visit that actually resolves the problem. No diagnostic visit followed by a return trip once the part is ordered. No wait for a callback. No living with a dripping faucet through a multi-day scheduling cycle. John shows up prepared to finish the job.
            </p>
            <p className="font-body" style={{ fontSize: "0.95rem", lineHeight: 1.8, color: "rgba(245,240,232,0.65)" }}>
              The same approach applies whether the call is a plumbing emergency at 3 AM or a routine handyman repair scheduled for a Tuesday afternoon. Prepared, efficient, and done in one visit — that&rsquo;s the JRL standard on every call.
            </p>

            {/* Differentiator stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0", marginTop: "2.5rem", border: "1px solid rgba(201,162,39,0.25)" }}>
              {[
                { val: "24/7", sub: "Always on call" },
                { val: "1 Visit", sub: "Typical resolution" },
                { val: "Parts", sub: "Brought to every call" },
              ].map(({ val, sub }, i) => (
                <div
                  key={val}
                  style={{
                    padding: "1.5rem 1.25rem",
                    borderRight: i < 2 ? "1px solid rgba(201,162,39,0.2)" : undefined,
                    textAlign: "center",
                  }}
                >
                  <div className="font-display" style={{ fontSize: "1.5rem", color: "#c9a227", lineHeight: 1 }}>{val}</div>
                  <div className="font-body" style={{ fontSize: "0.7rem", color: "rgba(245,240,232,0.5)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "0.35rem" }}>{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
