"use client";
import { useState } from "react";

export default function JRLNavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: "#0d0505",
        borderBottom: "1px solid rgba(201, 162, 39, 0.2)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "3.75rem",
        }}
      >
        {/* Wordmark */}
        <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div className="badge-247" aria-label="24/7 availability">24/7</div>
          <span className="font-display" style={{ fontSize: "1.1rem", color: "#f5f0e8", lineHeight: 1 }}>
            JRL <span style={{ color: "#c9a227" }}>Enterprises</span>
          </span>
        </a>

        <nav className="hidden md:flex" style={{ gap: "2rem" }} aria-label="Main navigation">
          {[["Services", "#services"], ["Process", "#process"], ["Reviews", "#reviews"], ["FAQ", "#faq"]].map(([label, href]) => (
            <a
              key={label}
              href={href}
              style={{
                fontFamily: "var(--font-familjen), sans-serif",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#8a6060",
                textDecoration: "none",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a227")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#8a6060")}
            >
              {label}
            </a>
          ))}
        </nav>

        <a href="tel:6477160133" className="btn-brass hidden md:inline-flex" style={{ padding: "0.65rem 1.25rem", fontSize: "0.78rem" }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 12 19.79 19.79 0 011 3.18 2 2 0 013 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
          </svg>
          647-716-0133
        </a>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          style={{ background: "none", border: "none", cursor: "pointer", color: "#f5f0e8", padding: "4px" }}
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div style={{ background: "#0d0505", borderTop: "1px solid rgba(201,162,39,0.15)", padding: "1.25rem 1.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {[["Services", "#services"], ["Process", "#process"], ["Reviews", "#reviews"], ["FAQ", "#faq"]].map(([label, href]) => (
            <a key={label} href={href} style={{ fontFamily: "var(--font-familjen), sans-serif", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8a6060", textDecoration: "none" }} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="tel:6477160133" className="btn-brass mt-2" style={{ justifyContent: "center" }}>Call John · 647-716-0133</a>
        </div>
      )}
    </header>
  );
}
