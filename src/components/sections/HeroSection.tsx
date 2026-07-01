"use client";

import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "1.05fr 0.95fr",
        gap: 0,
        alignItems: "stretch",
        background: "var(--wm-paper)",
        overflow: "hidden",
      }}
      className="hero-grid"
    >
      {/* Left Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "120px clamp(24px, 5vw, 90px) 50px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Eyebrow */}
        <div
          className="animate-wm-fade"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            marginBottom: "30px",
          }}
        >
          <span
            style={{ width: "38px", height: "1px", background: "var(--wm-gold)" }}
          />
          <span
            style={{
              fontSize: "11px",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "var(--wm-gold)",
              fontWeight: 600,
            }}
          >
            Maison de prêt-à-porter féminin
          </span>
        </div>

        {/* Title */}
        <h1
          className="animate-wm-up"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontWeight: 500,
            fontSize: "clamp(42px, 5.8vw, 90px)",
            lineHeight: 0.94,
            letterSpacing: "-0.01em",
            margin: 0,
            color: "var(--wm-ink)",
          }}
        >
          L&apos;élégance
          <br />
          <em style={{ fontStyle: "italic", color: "var(--wm-rust)" }}>
            qui impose
          </em>
          <br />
          le respect.
        </h1>

        {/* Description */}
        <p
          className="animate-wm-up"
          style={{
            animationDelay: "0.12s",
            maxWidth: "430px",
            margin: "30px 0 0",
            fontSize: "15px",
            lineHeight: 1.7,
            color: "var(--wm-ink2)",
            fontWeight: 300,
          }}
        >
          WOOMAAN habille la femme actuelle — dynamique, forte, audacieuse et
          fière. Des créations d&apos;exception, façonnées dans des matières
          nobles.
        </p>

        {/* CTAs */}
        <div
          className="animate-wm-up"
          style={{
            animationDelay: "0.24s",
            display: "flex",
            gap: "16px",
            marginTop: "36px",
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/catalogue"
            className="btn-primary"
            style={{ textDecoration: "none" }}
          >
            Découvrir la collection
          </Link>
          <Link
            href="#lookbook"
            style={{
              cursor: "pointer",
              textDecoration: "none",
              color: "var(--wm-ink)",
              padding: "17px 6px",
              fontSize: "12px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              fontWeight: 600,
              borderBottom: "1px solid var(--wm-ink)",
              alignSelf: "center",
            }}
          >
            Le lookbook →
          </Link>
        </div>

        {/* Stats - Now in normal flow */}
        <div
          className="animate-wm-up"
          style={{
            animationDelay: "0.36s",
            display: "flex",
            gap: "40px",
            alignItems: "baseline",
            marginTop: "50px",
            paddingTop: "30px",
            borderTop: "1px solid var(--wm-line)",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "32px",
                color: "var(--wm-rust)",
                lineHeight: 1,
              }}
            >
              6
            </div>
            <div
              style={{
                fontSize: "10px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--wm-muted)",
                marginTop: "6px",
              }}
            >
              Collections
            </div>
          </div>
          <div>
            <div
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "32px",
                color: "var(--wm-rust)",
                lineHeight: 1,
              }}
            >
              100%
            </div>
            <div
              style={{
                fontSize: "10px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--wm-muted)",
                marginTop: "6px",
              }}
            >
              Fait main
            </div>
          </div>
          <div>
            <div
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "32px",
                color: "var(--wm-rust)",
                lineHeight: 1,
              }}
            >
              48h
            </div>
            <div
              style={{
                fontSize: "10px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--wm-muted)",
                marginTop: "6px",
              }}
            >
              Livraison
            </div>
          </div>
        </div>
      </div>

      {/* Right Image */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          background: "var(--wm-paper2)",
        }}
      >
        <Image
          src="/images/orange-suit.jpg"
          alt="Tailleur signature WOOMAAN"
          fill
          style={{
            objectFit: "cover",
            objectPosition: "center 22%",
          }}
          className="animate-wm-scale"
          priority
        />

        {/* Overlay text */}
        <div
          className="animate-wm-fade"
          style={{
            animationDelay: "1.8s",
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
            fontFamily: "var(--font-cormorant)",
            fontStyle: "italic",
            fontSize: "clamp(60px, 10vw, 150px)",
            color: "rgba(255, 255, 255, 0.16)",
            letterSpacing: "0.02em",
            mixBlendMode: "overlay",
          }}
        >
          Woomaan
        </div>

        {/* Product tag */}
        <div
          className="animate-wm-up"
          style={{
            animationDelay: "0.5s",
            position: "absolute",
            right: "26px",
            bottom: "26px",
            background: "rgba(244, 239, 230, 0.92)",
            backdropFilter: "blur(6px)",
            padding: "16px 20px",
            maxWidth: "210px",
          }}
        >
          <div
            style={{
              fontSize: "10px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--wm-gold)",
              fontWeight: 600,
            }}
          >
            Signature
          </div>
          <div
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "22px",
              lineHeight: 1.1,
              marginTop: "4px",
            }}
          >
            Tailleur Présidente
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="desktop-only"
        style={{
          position: "absolute",
          right: "22px",
          top: "50%",
          transform: "translateY(-50%) rotate(90deg)",
          transformOrigin: "right center",
          fontSize: "10px",
          letterSpacing: "0.4em",
          textTransform: "uppercase",
          color: "var(--wm-muted)",
          zIndex: 3,
        }}
      >
        Scroll ↓
      </div>
    </section>
  );
}
