"use client";

import { values } from "@/lib/products";

export function ValuesSection() {
  return (
    <section
      style={{
        background: "var(--wm-ink)",
        color: "var(--wm-paper)",
        padding: "clamp(70px, 11vh, 140px) clamp(24px, 5vw, 90px)",
      }}
    >
      {/* Header */}
      <div style={{ maxWidth: "760px" }}>
        <span
          style={{
            fontSize: "11px",
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            color: "var(--wm-gold2)",
            fontWeight: 600,
          }}
        >
          Pourquoi WOOMAAN
        </span>
        <h2
          style={{
            fontFamily: "var(--font-cormorant)",
            fontWeight: 500,
            fontSize: "clamp(30px, 4.6vw, 60px)",
            lineHeight: 1.05,
            margin: "18px 0 0",
            color: "var(--wm-paper)",
          }}
        >
          L&apos;exigence dans chaque{" "}
          <em style={{ fontStyle: "italic", color: "var(--wm-gold2)" }}>
            détail
          </em>
        </h2>
      </div>

      {/* Values Grid */}
      <div
        className="values-grid"
        style={{
          marginTop: "clamp(46px, 7vh, 80px)",
        }}
      >
        {values.map((value) => (
          <div
            key={value.title}
            style={{
              borderTop: "1px solid rgba(244, 239, 230, 0.22)",
              paddingTop: "24px",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-cormorant)",
                fontStyle: "italic",
                fontSize: "26px",
                color: "var(--wm-gold2)",
                marginBottom: "14px",
              }}
            >
              ✦
            </div>
            <h3
              style={{
                fontFamily: "var(--font-manrope)",
                fontWeight: 600,
                fontSize: "15px",
                letterSpacing: "0.02em",
                margin: "0 0 12px",
              }}
            >
              {value.title}
            </h3>
            <p
              style={{
                fontSize: "13.5px",
                lineHeight: 1.7,
                color: "rgba(244, 239, 230, 0.68)",
                fontWeight: 300,
                margin: 0,
              }}
            >
              {value.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
