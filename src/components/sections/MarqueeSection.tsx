"use client";

export function MarqueeSection() {
  return (
    <div
      style={{
        background: "var(--wm-ink)",
        color: "var(--wm-paper)",
        overflow: "hidden",
        padding: "16px 0",
        whiteSpace: "nowrap",
      }}
    >
      <div
        className="animate-wm-marquee"
        style={{
          display: "inline-block",
          fontFamily: "var(--font-cormorant)",
          fontStyle: "italic",
          fontSize: "26px",
        }}
      >
        <span style={{ padding: "0 30px" }}>Élégance</span>
        <span style={{ color: "var(--wm-gold)" }}>✦</span>
        <span style={{ padding: "0 30px" }}>Puissance</span>
        <span style={{ color: "var(--wm-gold)" }}>✦</span>
        <span style={{ padding: "0 30px" }}>Distinction</span>
        <span style={{ color: "var(--wm-gold)" }}>✦</span>
        <span style={{ padding: "0 30px" }}>Fierté</span>
        <span style={{ color: "var(--wm-gold)" }}>✦</span>
        <span style={{ padding: "0 30px" }}>Élégance</span>
        <span style={{ color: "var(--wm-gold)" }}>✦</span>
        <span style={{ padding: "0 30px" }}>Puissance</span>
        <span style={{ color: "var(--wm-gold)" }}>✦</span>
        <span style={{ padding: "0 30px" }}>Distinction</span>
        <span style={{ color: "var(--wm-gold)" }}>✦</span>
        <span style={{ padding: "0 30px" }}>Fierté</span>
        <span style={{ color: "var(--wm-gold)" }}>✦</span>
      </div>
    </div>
  );
}
