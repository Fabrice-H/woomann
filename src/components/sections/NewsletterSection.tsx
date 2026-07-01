"use client";

export function NewsletterSection() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "clamp(80px, 14vh, 180px) clamp(24px, 5vw, 90px)",
        textAlign: "center",
        background: "var(--wm-ink)",
        color: "var(--wm-paper)",
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/images/woomaan-banner.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.16,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          maxWidth: "640px",
          margin: "0 auto",
        }}
      >
        <span
          style={{
            fontSize: "11px",
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            color: "var(--wm-gold2)",
            fontWeight: 600,
          }}
        >
          Le cercle WOOMAAN
        </span>
        <h2
          style={{
            fontFamily: "var(--font-cormorant)",
            fontWeight: 500,
            fontSize: "clamp(32px, 5vw, 66px)",
            lineHeight: 1.02,
            margin: "20px 0 0",
            color: "var(--wm-paper)",
          }}
        >
          Les nouvelles collections,
          <br />
          <em style={{ fontStyle: "italic", color: "var(--wm-gold2)" }}>
            avant tout le monde.
          </em>
        </h2>
        <p
          style={{
            fontSize: "15px",
            lineHeight: 1.7,
            color: "rgba(244, 239, 230, 0.72)",
            fontWeight: 300,
            margin: "22px auto 34px",
            maxWidth: "440px",
          }}
        >
          Rejoignez le cercle privé et recevez nos lancements, invitations et
          pièces en édition limitée en avant-première.
        </p>

        {/* Form */}
        <form
          onSubmit={(e) => e.preventDefault()}
          style={{
            display: "flex",
            gap: 0,
            maxWidth: "460px",
            margin: "0 auto",
            borderBottom: "1px solid rgba(244, 239, 230, 0.4)",
          }}
        >
          <input
            type="email"
            placeholder="Votre adresse e-mail"
            style={{
              flex: 1,
              background: "none",
              border: "none",
              outline: "none",
              color: "var(--wm-paper)",
              fontFamily: "var(--font-manrope)",
              fontSize: "14px",
              padding: "16px 4px",
            }}
          />
          <button
            type="submit"
            style={{
              background: "none",
              border: "none",
              color: "var(--wm-paper)",
              cursor: "pointer",
              fontFamily: "var(--font-manrope)",
              fontSize: "12px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              fontWeight: 600,
              padding: "16px 6px",
            }}
          >
            S&apos;inscrire →
          </button>
        </form>
      </div>
    </section>
  );
}
