"use client";

import Image from "next/image";
import { univers } from "@/lib/products";

export function UniversSection() {
  return (
    <section
      id="univers"
      style={{ padding: "clamp(70px, 11vh, 140px) clamp(16px, 3vw, 44px)" }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "52px" }}>
        <span className="section-eyebrow">L&apos;univers WOOMAAN</span>
        <h2
          style={{
            fontFamily: "var(--font-cormorant)",
            fontWeight: 500,
            fontSize: "clamp(32px, 4.8vw, 64px)",
            lineHeight: 1,
            margin: "16px auto 0",
            maxWidth: "760px",
          }}
        >
          Une journée de{" "}
          <em style={{ fontStyle: "italic", color: "var(--wm-rust)" }}>
            femme de pouvoir
          </em>
        </h2>
      </div>

      {/* Grid */}
      <div
        className="univers-grid"
        style={{ maxWidth: "1500px", margin: "0 auto" }}
      >
        {univers.map((item) => (
          <div
            key={item.caption}
            style={{
              position: "relative",
              overflow: "hidden",
              aspectRatio: "3/4",
              background: "var(--wm-paper2)",
            }}
          >
            <Image
              src={item.image}
              alt={item.caption}
              fill
              style={{
                objectFit: "cover",
                objectPosition: "center 22%",
                transition: "transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />

            {/* Caption overlay */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                padding: "22px",
                background:
                  "linear-gradient(180deg, transparent, rgba(33, 27, 20, 0.82))",
                opacity: 0,
                transition: "opacity 0.5s",
                fontFamily: "var(--font-cormorant)",
                fontStyle: "italic",
                fontSize: "24px",
                color: "#fff",
              }}
              className="univers-caption"
            >
              {item.caption}
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .univers-grid > div:hover img {
          transform: scale(1.06);
        }
        .univers-grid > div:hover .univers-caption {
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
