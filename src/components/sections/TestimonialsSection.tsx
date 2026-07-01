"use client";

import { testimonials } from "@/lib/products";

export function TestimonialsSection() {
  return (
    <section
      style={{
        background: "var(--wm-paper2)",
        padding: "clamp(70px, 11vh, 140px) clamp(24px, 5vw, 90px)",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "56px" }}>
        <span className="section-eyebrow">Elles témoignent</span>
      </div>

      {/* Grid */}
      <div
        className="testimonials-grid"
        style={{ maxWidth: "1200px", margin: "0 auto" }}
      >
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.name}
            style={{ textAlign: "center" }}
          >
            <div
              style={{
                color: "var(--wm-gold)",
                letterSpacing: "0.3em",
                fontSize: "13px",
                marginBottom: "20px",
              }}
            >
              ★★★★★
            </div>
            <p
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(20px, 1.6vw, 25px)",
                lineHeight: 1.5,
                color: "var(--wm-ink)",
                fontStyle: "italic",
                margin: "0 0 24px",
              }}
            >
              {testimonial.text}
            </p>
            <div
              style={{
                fontFamily: "var(--font-manrope)",
                fontWeight: 600,
                fontSize: "13px",
                letterSpacing: "0.04em",
              }}
            >
              {testimonial.name}
            </div>
            <div
              style={{
                fontSize: "11px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--wm-muted)",
                marginTop: "5px",
              }}
            >
              {testimonial.role}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
