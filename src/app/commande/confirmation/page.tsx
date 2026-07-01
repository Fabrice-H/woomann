"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MessageCircle, CheckCircle, Clock, ArrowRight, Home } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("commande");
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 500);
    return () => clearTimeout(timer);
  }, []);

  if (!showContent) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: "var(--wm-paper)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "100px",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              margin: "0 auto 16px",
              border: "2px solid var(--wm-gold)",
              borderTopColor: "transparent",
              borderRadius: "50%",
              animation: "wmSpin 0.8s linear infinite",
            }}
          />
          <p style={{ fontSize: "14px", color: "var(--wm-muted)" }}>
            Ouverture de WhatsApp...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main style={{ paddingTop: "100px" }}>
      <section
        style={{
          padding: "clamp(60px, 10vh, 100px) 20px",
          maxWidth: "600px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        {/* Success Icon */}
        <div
          style={{
            width: "80px",
            height: "80px",
            margin: "0 auto 24px",
            borderRadius: "50%",
            background: "rgba(169, 131, 74, 0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: "wmUp 0.6s ease both",
          }}
        >
          <MessageCircle size={36} style={{ color: "var(--wm-gold)" }} />
        </div>

        {/* Title */}
        <h1
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(28px, 5vw, 40px)",
            fontWeight: 500,
            marginBottom: "12px",
            animation: "wmUp 0.6s ease 0.1s both",
          }}
        >
          Commande préparée !
        </h1>

        {/* Order Number */}
        {orderNumber && (
          <p
            style={{
              fontSize: "14px",
              color: "var(--wm-muted)",
              marginBottom: "28px",
              animation: "wmUp 0.6s ease 0.2s both",
            }}
          >
            N° de commande :{" "}
            <span style={{ fontWeight: 600, color: "var(--wm-ink)" }}>
              {orderNumber}
            </span>
          </p>
        )}

        {/* Important Notice */}
        <div
          style={{
            border: "1px solid var(--wm-gold)",
            background: "rgba(169, 131, 74, 0.05)",
            padding: "24px",
            marginBottom: "32px",
            textAlign: "left",
            animation: "wmUp 0.6s ease 0.3s both",
          }}
        >
          <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
            <Clock size={20} style={{ color: "var(--wm-gold)", flexShrink: 0, marginTop: "2px" }} />
            <div>
              <p style={{ fontWeight: 600, marginBottom: "8px" }}>
                Dernière étape importante !
              </p>
              <p style={{ fontSize: "14px", color: "var(--wm-ink2)", lineHeight: 1.6 }}>
                WhatsApp s&apos;est ouvert avec votre commande pré-rédigée.
                <strong style={{ color: "var(--wm-ink)" }}> Appuyez sur « Envoyer »</strong> pour
                finaliser votre commande auprès de WOOMAAN.
              </p>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
            marginBottom: "32px",
            animation: "wmUp 0.6s ease 0.4s both",
          }}
        >
          {[
            { icon: MessageCircle, label: "Envoyez le message", status: "À faire" },
            { icon: CheckCircle, label: "Confirmation", status: "En attente" },
            { icon: CheckCircle, label: "Livraison", status: "En attente" },
          ].map((step, i) => (
            <div
              key={i}
              style={{
                border: `1px solid ${i === 0 ? "var(--wm-gold)" : "var(--wm-line)"}`,
                background: i === 0 ? "rgba(169, 131, 74, 0.05)" : "transparent",
                padding: "16px 12px",
              }}
            >
              <step.icon
                size={20}
                style={{
                  margin: "0 auto 8px",
                  color: i === 0 ? "var(--wm-gold)" : "var(--wm-muted)",
                }}
              />
              <p
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: i === 0 ? "var(--wm-ink)" : "var(--wm-muted)",
                }}
              >
                {step.label}
              </p>
              <p
                style={{
                  fontSize: "10px",
                  marginTop: "4px",
                  color: i === 0 ? "var(--wm-gold)" : "var(--wm-muted)",
                }}
              >
                {step.status}
              </p>
            </div>
          ))}
        </div>

        {/* Note */}
        <div
          style={{
            border: "1px solid var(--wm-line)",
            padding: "16px",
            marginBottom: "32px",
            textAlign: "left",
            animation: "wmUp 0.6s ease 0.5s both",
          }}
        >
          <p style={{ fontSize: "13px", color: "var(--wm-muted)", lineHeight: 1.6 }}>
            <strong style={{ color: "var(--wm-ink)" }}>
              Vous n&apos;avez pas envoyé le message ?
            </strong>
            <br />
            Pas de souci. Vous pouvez nous écrire directement sur WhatsApp ou nous
            appeler au +225 05 00 43 86 49.
          </p>
        </div>

        {/* Actions */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            animation: "wmUp 0.6s ease 0.6s both",
          }}
        >
          <Link
            href="/catalogue"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              background: "var(--wm-ink)",
              color: "var(--wm-paper)",
              padding: "18px 32px",
              fontSize: "12px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Continuer mes achats
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              border: "1px solid var(--wm-line)",
              color: "var(--wm-ink)",
              padding: "16px 32px",
              fontSize: "12px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            <Home size={16} />
            Retour à l&apos;accueil
          </Link>
        </div>
      </section>
    </main>
  );
}

function LoadingFallback() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "var(--wm-paper)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: "100px",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            width: "48px",
            height: "48px",
            margin: "0 auto 16px",
            border: "2px solid var(--wm-gold)",
            borderTopColor: "transparent",
            borderRadius: "50%",
            animation: "wmSpin 0.8s linear infinite",
          }}
        />
        <p style={{ fontSize: "14px", color: "var(--wm-muted)" }}>Chargement...</p>
      </div>
    </main>
  );
}

export default function OrderConfirmationPage() {
  return (
    <>
      <Header />
      <Suspense fallback={<LoadingFallback />}>
        <ConfirmationContent />
      </Suspense>
      <Footer />
      <CartDrawer />
    </>
  );
}
