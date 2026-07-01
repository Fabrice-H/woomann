"use client";

import Image from "next/image";
import Link from "next/link";
import { collections } from "@/lib/products";

export function CollectionsSection() {
  return (
    <section style={{ padding: "0 clamp(16px, 3vw, 44px) clamp(60px, 9vh, 120px)" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "20px",
          padding: "0 8px 40px",
        }}
      >
        <div>
          <span className="section-eyebrow">Les collections</span>
          <h2 className="section-title">
            Six univers,
            <em style={{ fontStyle: "italic", color: "var(--wm-rust)" }}>
              {" "}
              une signature
            </em>
          </h2>
        </div>
        <Link
          href="/catalogue"
          className="btn-secondary"
          style={{ textDecoration: "none" }}
        >
          Tout voir →
        </Link>
      </div>

      {/* Grid */}
      <div className="collections-grid">
        {collections.map((col) => (
          <Link
            key={col.label}
            href={`/catalogue?cat=${col.label === "Sur-mesure" ? "Tout" : col.label}`}
            style={{
              position: "relative",
              cursor: "pointer",
              overflow: "hidden",
              aspectRatio: "3/3.7",
              background: "var(--wm-paper2)",
              textDecoration: "none",
            }}
          >
            <Image
              src={col.image}
              alt={col.label}
              fill
              style={{
                objectFit: "cover",
                objectPosition: "center 20%",
                transition: "transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />

            {/* Overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(33, 27, 20, 0) 40%, rgba(33, 27, 20, 0.9))",
                opacity: 0.18,
                transition: "opacity 0.5s",
              }}
            />

            {/* Number */}
            <div
              style={{
                position: "absolute",
                left: "18px",
                top: "16px",
                fontFamily: "var(--font-cormorant)",
                fontSize: "15px",
                color: "rgba(255, 255, 255, 0.85)",
              }}
            >
              {col.number}
            </div>

            {/* Label */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                padding: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(22px, 2.4vw, 34px)",
                  color: "#fff",
                }}
              >
                {col.label}
              </span>
              <span
                style={{
                  color: "#fff",
                  fontSize: "13px",
                  letterSpacing: "0.1em",
                }}
              >
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
