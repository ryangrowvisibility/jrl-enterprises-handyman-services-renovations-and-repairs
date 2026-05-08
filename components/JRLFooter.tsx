export default function JRLFooter() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: "#0d0505", borderTop: "1px solid rgba(201,162,39,0.15)", padding: "2rem 0" }} role="contentinfo">
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div className="badge-247">24/7</div>
          <span className="font-display" style={{ fontSize: "1rem", color: "#f5f0e8", lineHeight: 1 }}>
            JRL <span style={{ color: "#c9a227" }}>Enterprises</span>
          </span>
        </div>
        <div className="font-body" style={{ fontSize: "0.75rem", color: "#8a6060", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
          Toronto & GTA · 647-716-0133 · Always Available
        </div>
        <div className="font-body" style={{ fontSize: "0.7rem", color: "rgba(138,96,96,0.5)" }}>
          © {year} JRL Enterprises
        </div>
      </div>
    </footer>
  );
}
