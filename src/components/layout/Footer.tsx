"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer
      id="contact"
      style={{
        background: "var(--wm-paper)",
        padding: "clamp(64px, 9vh, 110px) clamp(24px, 5vw, 90px) 40px",
      }}
    >
      <div
        className="footer-grid"
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          paddingBottom: "60px",
          borderBottom: "1px solid var(--wm-line)",
        }}
      >
        {/* Brand Column */}
        <div>
          <div
            style={{
              fontFamily: "var(--font-manrope)",
              fontWeight: 600,
              fontSize: "26px",
              letterSpacing: "0.42em",
              paddingLeft: "0.42em",
            }}
          >
            WOOMAAN
          </div>
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.7,
              color: "var(--wm-ink2)",
              fontWeight: 300,
              maxWidth: "340px",
              margin: "22px 0 0",
            }}
          >
            Maison ivoirienne de prêt-à-porter féminin. Nous révélons la
            présence de la femme actuelle — dynamique, forte, audacieuse et
            fière.
          </p>
          <div
            style={{
              fontFamily: "var(--font-cormorant)",
              fontStyle: "italic",
              fontSize: "22px",
              color: "var(--wm-rust)",
              marginTop: "24px",
            }}
          >
            Élégance. Puissance. Distinction.
          </div>
        </div>

        {/* Boutique Column */}
        <div>
          <div
            style={{
              fontSize: "10px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--wm-muted)",
              marginBottom: "20px",
            }}
          >
            Boutique
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "13px",
              fontSize: "14px",
            }}
          >
            <Link
              href="/catalogue?cat=Tailleurs"
              style={{
                cursor: "pointer",
                color: "var(--wm-ink)",
                textDecoration: "none",
              }}
            >
              Tailleurs
            </Link>
            <Link
              href="/catalogue?cat=Robes"
              style={{
                cursor: "pointer",
                color: "var(--wm-ink)",
                textDecoration: "none",
              }}
            >
              Robes
            </Link>
            <Link
              href="/catalogue?cat=Ensembles"
              style={{
                cursor: "pointer",
                color: "var(--wm-ink)",
                textDecoration: "none",
              }}
            >
              Ensembles
            </Link>
            <Link
              href="/catalogue"
              style={{
                cursor: "pointer",
                color: "var(--wm-ink)",
                textDecoration: "none",
              }}
            >
              Sur-mesure
            </Link>
          </div>
        </div>

        {/* Contact Column */}
        <div>
          <div
            style={{
              fontSize: "10px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--wm-muted)",
              marginBottom: "20px",
            }}
          >
            Contact
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "13px",
              fontSize: "14px",
              color: "var(--wm-ink2)",
            }}
          >
            <a
              href="tel:+2250500438649"
              style={{ color: "var(--wm-ink2)", textDecoration: "none" }}
            >
              +225 05 00 43 86 49
            </a>
            <a
              href="mailto:woomaan.diva@gmail.com"
              style={{ color: "var(--wm-ink2)", textDecoration: "none" }}
            >
              woomaan.diva@gmail.com
            </a>
            <span>Abidjan, Côte d&apos;Ivoire</span>
            <a
              href="https://wa.me/2250500438649"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--wm-rust)",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              WhatsApp →
            </a>
          </div>
        </div>

        {/* Payment Column */}
        <div>
          <div
            style={{
              fontSize: "10px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--wm-muted)",
              marginBottom: "20px",
            }}
          >
            Paiement
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "13px",
              fontSize: "14px",
              color: "var(--wm-ink2)",
            }}
          >
            <span>Wave</span>
            <span>Orange Money</span>
            <span>MTN Money</span>
            <span>WhatsApp · à la livraison</span>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          maxWidth: "1400px",
          margin: "28px auto 0",
          fontSize: "11px",
          letterSpacing: "0.1em",
          color: "var(--wm-muted)",
        }}
      >
        <span>© 2026 WOOMAAN · Tous droits réservés</span>
        <span>Conçu par SEGNOX Studio</span>
      </div>
    </footer>
  );
}
