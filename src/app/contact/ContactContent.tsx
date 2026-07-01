"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, Clock, Send } from "lucide-react";
import { WHATSAPP_NUMBER, buildWhatsAppLink } from "@/lib/whatsapp";

export default function ContactContent() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    const whatsappMessage = `*Nouveau message - Contact WOOMAAN*

*Nom:* ${formData.name}
*Email:* ${formData.email || "Non renseigné"}
*Tél:* ${formData.phone || "Non renseigné"}
*Objet:* ${formData.subject}

*Message:*
${formData.message}`;

    const link = buildWhatsAppLink(WHATSAPP_NUMBER, whatsappMessage);
    window.open(link, "_blank");

    setSending(false);
  };

  return (
    <section
      style={{
        padding: "clamp(20px, 3vw, 50px) clamp(16px, 3vw, 44px) clamp(80px, 12vh, 140px)",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <span className="section-eyebrow">Nous contacter</span>
        <h1
          style={{
            fontFamily: "var(--font-cormorant)",
            fontWeight: 500,
            fontSize: "clamp(38px, 5vw, 64px)",
            lineHeight: 1,
            margin: "16px 0 0",
          }}
        >
          Parlons de votre{" "}
          <em style={{ fontStyle: "italic", color: "var(--wm-rust)" }}>projet</em>
        </h1>
        <p
          style={{
            maxWidth: "540px",
            margin: "24px auto 0",
            fontSize: "16px",
            lineHeight: 1.7,
            color: "var(--wm-ink2)",
            fontWeight: 300,
          }}
        >
          Une question, une commande sur-mesure ou simplement envie de
          découvrir notre atelier ? Nous sommes à votre écoute.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.2fr",
          gap: "clamp(40px, 6vw, 80px)",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
        className="contact-grid"
      >
        {/* Contact Info */}
        <div>
          <h2
            style={{
              fontFamily: "var(--font-cormorant)",
              fontWeight: 500,
              fontSize: "28px",
              marginBottom: "32px",
            }}
          >
            Nos coordonnées
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            {/* Address */}
            <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  background: "var(--wm-paper2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <MapPin size={20} style={{ color: "var(--wm-gold)" }} />
              </div>
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "var(--wm-muted)",
                    marginBottom: "6px",
                    fontWeight: 600,
                  }}
                >
                  Adresse
                </div>
                <p style={{ fontSize: "15px", color: "var(--wm-ink)", margin: 0 }}>
                  Abidjan, Côte d&apos;Ivoire
                </p>
              </div>
            </div>

            {/* Phone */}
            <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  background: "var(--wm-paper2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Phone size={20} style={{ color: "var(--wm-gold)" }} />
              </div>
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "var(--wm-muted)",
                    marginBottom: "6px",
                    fontWeight: 600,
                  }}
                >
                  Téléphone
                </div>
                <a
                  href="tel:+2250500438649"
                  style={{
                    fontSize: "15px",
                    color: "var(--wm-ink)",
                    textDecoration: "none",
                  }}
                >
                  +225 05 00 43 86 49
                </a>
              </div>
            </div>

            {/* Email */}
            <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  background: "var(--wm-paper2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Mail size={20} style={{ color: "var(--wm-gold)" }} />
              </div>
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "var(--wm-muted)",
                    marginBottom: "6px",
                    fontWeight: 600,
                  }}
                >
                  Email
                </div>
                <a
                  href="mailto:woomaan.diva@gmail.com"
                  style={{
                    fontSize: "15px",
                    color: "var(--wm-ink)",
                    textDecoration: "none",
                  }}
                >
                  woomaan.diva@gmail.com
                </a>
              </div>
            </div>

            {/* Hours */}
            <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  background: "var(--wm-paper2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Clock size={20} style={{ color: "var(--wm-gold)" }} />
              </div>
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "var(--wm-muted)",
                    marginBottom: "6px",
                    fontWeight: 600,
                  }}
                >
                  Horaires
                </div>
                <p style={{ fontSize: "15px", color: "var(--wm-ink)", margin: 0 }}>
                  Lun - Sam : 9h - 18h
                </p>
              </div>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              marginTop: "40px",
              background: "#25D366",
              color: "#fff",
              padding: "16px 28px",
              fontSize: "12px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 600,
              textDecoration: "none",
              transition: "opacity 0.3s",
            }}
          >
            <MessageCircle size={18} />
            Écrire sur WhatsApp
          </a>
        </div>

        {/* Contact Form */}
        <div
          style={{
            background: "var(--wm-paper2)",
            padding: "clamp(28px, 4vw, 44px)",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-cormorant)",
              fontWeight: 500,
              fontSize: "28px",
              marginBottom: "28px",
            }}
          >
            Envoyez-nous un message
          </h2>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {/* Name */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "11px",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "var(--wm-muted)",
                  marginBottom: "8px",
                  fontWeight: 600,
                }}
              >
                Nom complet *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Votre nom"
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  border: "1px solid var(--wm-line)",
                  background: "var(--wm-paper)",
                  fontSize: "14px",
                  fontFamily: "var(--font-manrope)",
                  outline: "none",
                }}
              />
            </div>

            {/* Email & Phone */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "11px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "var(--wm-muted)",
                    marginBottom: "8px",
                    fontWeight: 600,
                  }}
                >
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@exemple.com"
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    border: "1px solid var(--wm-line)",
                    background: "var(--wm-paper)",
                    fontSize: "14px",
                    fontFamily: "var(--font-manrope)",
                    outline: "none",
                  }}
                />
              </div>
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "11px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "var(--wm-muted)",
                    marginBottom: "8px",
                    fontWeight: 600,
                  }}
                >
                  Téléphone
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+225 XX XX XX XX"
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    border: "1px solid var(--wm-line)",
                    background: "var(--wm-paper)",
                    fontSize: "14px",
                    fontFamily: "var(--font-manrope)",
                    outline: "none",
                  }}
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "11px",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "var(--wm-muted)",
                  marginBottom: "8px",
                  fontWeight: 600,
                }}
              >
                Objet *
              </label>
              <select
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  border: "1px solid var(--wm-line)",
                  background: "var(--wm-paper)",
                  fontSize: "14px",
                  fontFamily: "var(--font-manrope)",
                  outline: "none",
                  cursor: "pointer",
                }}
              >
                <option value="">Choisir un sujet</option>
                <option value="Commande sur-mesure">Commande sur-mesure</option>
                <option value="Question produit">Question sur un produit</option>
                <option value="Rendez-vous atelier">Rendez-vous à l&apos;atelier</option>
                <option value="Partenariat">Partenariat / Collaboration</option>
                <option value="Autre">Autre demande</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "11px",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "var(--wm-muted)",
                  marginBottom: "8px",
                  fontWeight: 600,
                }}
              >
                Message *
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Décrivez votre demande..."
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  border: "1px solid var(--wm-line)",
                  background: "var(--wm-paper)",
                  fontSize: "14px",
                  fontFamily: "var(--font-manrope)",
                  outline: "none",
                  resize: "vertical",
                }}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={sending}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                background: "var(--wm-ink)",
                color: "var(--wm-paper)",
                padding: "18px 32px",
                fontSize: "12px",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
                transition: "background 0.3s",
              }}
            >
              <Send size={16} />
              {sending ? "Envoi..." : "Envoyer via WhatsApp"}
            </button>
          </form>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
