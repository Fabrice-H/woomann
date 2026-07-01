"use client";

export function ManifestoSection() {
  return (
    <section
      style={{
        padding: "clamp(80px, 12vh, 160px) clamp(24px, 5vw, 90px)",
        maxWidth: "1000px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <div>
        <span className="section-eyebrow">Notre manifeste</span>
        <h2
          style={{
            fontFamily: "var(--font-cormorant)",
            fontWeight: 500,
            fontSize: "clamp(34px, 5vw, 68px)",
            lineHeight: 1.08,
            margin: "26px 0 0",
            color: "var(--wm-ink)",
          }}
        >
          Nous n&apos;habillons pas une femme.
          <br />
          <em style={{ fontStyle: "italic", color: "var(--wm-rust)" }}>
            Nous révélons sa présence.
          </em>
        </h2>
        <p
          style={{
            maxWidth: "600px",
            margin: "34px auto 0",
            fontSize: "17px",
            lineHeight: 1.8,
            color: "var(--wm-ink2)",
            fontWeight: 300,
          }}
        >
          Chaque pièce est une déclaration. Une architecture de tissu pensée
          pour la dirigeante, l&apos;entrepreneure, la femme qui entre dans une
          pièce et change l&apos;air qu&apos;on y respire. WOOMAAN, c&apos;est
          l&apos;art ivoirien du prêt-à-porter porté au rang de signature.
        </p>
      </div>
    </section>
  );
}
