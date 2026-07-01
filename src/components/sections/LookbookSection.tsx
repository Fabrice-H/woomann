"use client";

import Image from "next/image";
import Link from "next/link";
import { looks } from "@/lib/products";

export function LookbookSection() {
  return (
    <section
      id="lookbook"
      style={{ padding: "clamp(70px, 11vh, 150px) clamp(24px, 5vw, 90px)" }}
    >
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "clamp(50px, 8vh, 100px)",
        }}
      >
        <span className="section-eyebrow">Lookbook</span>
        <h2
          style={{
            fontFamily: "var(--font-cormorant)",
            fontWeight: 500,
            fontSize: "clamp(34px, 5.4vw, 74px)",
            lineHeight: 1,
            margin: "16px 0 0",
          }}
        >
          L&apos;atelier en{" "}
          <em style={{ fontStyle: "italic", color: "var(--wm-rust)" }}>
            mouvement
          </em>
        </h2>
      </div>

      {/* Looks */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "clamp(60px, 12vh, 150px)",
          maxWidth: "1300px",
          margin: "0 auto",
        }}
      >
        {looks.map((look, idx) => (
          <div
            key={look.productId}
            className="lookbook-item"
            style={{
              direction: idx % 2 === 1 ? "rtl" : "ltr",
            }}
          >
            {/* Image */}
            <div
              style={{
                overflow: "hidden",
                aspectRatio: "4/5",
                background: "var(--wm-paper2)",
                direction: "ltr",
              }}
            >
              <Image
                src={look.image}
                alt={look.title}
                width={600}
                height={750}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            </div>

            {/* Content */}
            <div style={{ direction: "ltr" }}>
              <span
                style={{
                  fontSize: "11px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "var(--wm-gold)",
                  fontWeight: 600,
                }}
              >
                {look.tag}
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontWeight: 500,
                  fontSize: "clamp(30px, 4vw, 54px)",
                  lineHeight: 1.02,
                  margin: "18px 0 0",
                }}
              >
                {look.title}
              </h3>
              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.8,
                  color: "var(--wm-ink2)",
                  fontWeight: 300,
                  margin: "22px 0 30px",
                  maxWidth: "420px",
                }}
              >
                {look.description}
              </p>
              <Link
                href={`/produit/${look.productId}`}
                className="btn-secondary"
                style={{ textDecoration: "none" }}
              >
                Découvrir la pièce →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
