"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Is JRL Enterprises really available 24 hours a day?",
    a: "Yes. John is available 24/7 including nights, weekends, and holidays. Plumbing and home repair issues don't follow business hours — if you have a leaking pipe at 11 PM, call 647-716-0133. He'll assess the situation and either come out immediately or schedule the earliest available time depending on urgency.",
  },
  {
    q: "What areas in the GTA does JRL serve?",
    a: "JRL Enterprises operates across Toronto and the Greater Toronto Area. Call 647-716-0133 to confirm availability for your specific location within the GTA.",
  },
  {
    q: "Why does John bring parts with him?",
    a: "Experience. After handling enough plumbing calls, you develop an accurate read of what a given problem typically requires before arriving on site. John carries common repair components and fixtures in his truck so that when he arrives, he can often resolve the issue in the same visit rather than diagnosing and then returning once parts are sourced. This saves you time and typically gets the issue resolved faster.",
  },
  {
    q: "Can you fix a plumbing issue the same day I call?",
    a: "In most cases, yes. 24/7 availability means same-day service is the standard, not the exception. Urgent calls — active leaks, backed-up drains — are prioritized. For non-urgent repairs, scheduling is typically quick.",
  },
  {
    q: "Do you handle both plumbing and general handyman work?",
    a: "Yes. JRL covers plumbing repairs, drain service, and general handyman work including door hardware, drywall, cabinet repairs, and small renovations. The combination is useful for jobs that involve both — for example, a bathroom fixture upgrade that requires both carpentry and plumbing connections.",
  },
  {
    q: "How do I get a quote?",
    a: "Call 647-716-0133 and describe the issue or job. John will give you an honest assessment of what's involved. For plumbing and repair calls, pricing is typically discussed before the work begins so there are no surprises.",
  },
  {
    q: "What if my issue is an emergency?",
    a: "Call immediately at 647-716-0133. JRL is available around the clock specifically for this situation. Active leaks, backed-up drains, or any water-related emergency — call now. Don't wait until morning.",
  },
];

export default function JRLFAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      style={{ background: "#1a0a0a", padding: "5rem 0", borderTop: "1px solid rgba(201,162,39,0.15)" }}
      aria-labelledby="faq-heading"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "3rem" }} className="lg:grid-cols-[1fr_2fr]">
          <div>
            <div className="label-tag mb-4">FAQ</div>
            <h2
              id="faq-heading"
              className="font-display"
              style={{ fontSize: "clamp(1.75rem, 4vw, 3.5rem)", color: "#f5f0e8", lineHeight: 0.95 }}
            >
              Got<br />Questions?
            </h2>
            <hr className="rule-brass mt-6 mb-6" style={{ width: "3rem" }} />
            <p className="font-body" style={{ fontSize: "0.875rem", color: "#8a6060", lineHeight: 1.7 }}>
              Still unsure? Call John directly at{" "}
              <a href="tel:6477160133" style={{ color: "#c9a227", fontWeight: 700, textDecoration: "none" }}>
                647-716-0133
              </a>
              {" "}— he answers his own phone, 24/7.
            </p>
          </div>

          <div style={{ border: "1px solid rgba(201,162,39,0.15)" }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ borderBottom: i < faqs.length - 1 ? "1px solid rgba(201,162,39,0.1)" : undefined }}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full text-left"
                  style={{
                    padding: "1.25rem 1.5rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "1rem",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                  aria-expanded={open === i}
                >
                  <span className="font-body" style={{ fontSize: "0.92rem", color: "#f5f0e8", lineHeight: 1.4, fontWeight: 600 }}>
                    {faq.q}
                  </span>
                  <span
                    className="font-display"
                    style={{
                      fontSize: "1.2rem",
                      color: "#c9a227",
                      flexShrink: 0,
                      transition: "transform 0.2s ease-out",
                      transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                      lineHeight: 1,
                    }}
                  >
                    +
                  </span>
                </button>
                {open === i && (
                  <div style={{ padding: "0 1.5rem 1.25rem", background: "#110606" }}>
                    <p className="font-body" style={{ fontSize: "0.875rem", lineHeight: 1.8, color: "#8a6060" }}>
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
