import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import CatalogueContent from "./CatalogueContent";

export const metadata = {
  title: "Boutique | WOOMAAN",
  description:
    "Découvrez notre collection de tailleurs, robes, ensembles et chemises. Prêt-à-porter féminin d'exception façonné à Abidjan.",
};

export default function CataloguePage() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: "100px" }}>
        <Suspense fallback={<CatalogueLoading />}>
          <CatalogueContent />
        </Suspense>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}

function CatalogueLoading() {
  return (
    <section style={{ padding: "0 clamp(16px, 3vw, 44px) clamp(60px, 9vh, 120px)" }}>
      <div style={{ textAlign: "center", marginBottom: "50px" }}>
        <span className="section-eyebrow">Boutique</span>
        <h1
          style={{
            fontFamily: "var(--font-cormorant)",
            fontWeight: 500,
            fontSize: "clamp(38px, 5.4vw, 72px)",
            lineHeight: 1,
            margin: "16px 0 0",
          }}
        >
          Notre{" "}
          <em style={{ fontStyle: "italic", color: "var(--wm-rust)" }}>
            collection
          </em>
        </h1>
      </div>
      <div style={{ textAlign: "center", padding: "60px 0" }}>
        <div
          style={{
            width: "32px",
            height: "32px",
            border: "2px solid var(--wm-line)",
            borderTopColor: "var(--wm-ink)",
            borderRadius: "50%",
            animation: "wmSpin 0.8s linear infinite",
            margin: "0 auto",
          }}
        />
      </div>
    </section>
  );
}
