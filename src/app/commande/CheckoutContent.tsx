"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  User,
  MapPin,
  Truck,
  CreditCard,
  MessageCircle,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import { useCartStore } from "@/stores/cart-store";
import { formatPrice } from "@/lib/products";
import {
  SHIPPING_OPTIONS,
  PAYMENT_METHODS,
  generateOrderNumber,
  buildWhatsAppOrderLink,
  type OrderDetails,
} from "@/lib/whatsapp";

export default function CheckoutContent() {
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();
  const [isMounted, setIsMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedShipping, setSelectedShipping] = useState(SHIPPING_OPTIONS[0]);
  const [selectedPayment, setSelectedPayment] = useState(PAYMENT_METHODS[0].id);
  const [showInfo, setShowInfo] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    city: "Abidjan",
    notes: "",
  });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const subtotal = isMounted ? getTotal() : 0;
  const total = subtotal + selectedShipping.price;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (items.length === 0) return;

    setLoading(true);

    const orderNumber = generateOrderNumber();
    const orderDetails: OrderDetails = {
      orderNumber,
      customerName: `${formData.firstName} ${formData.lastName}`,
      customerPhone: formData.phone,
      customerAddress: formData.address,
      customerCity: formData.city,
      customerNotes: formData.notes,
      paymentMethod: selectedPayment,
      shippingMethod: selectedShipping.id,
      items,
      subtotal,
      deliveryFee: selectedShipping.price,
      total,
    };

    const whatsappLink = buildWhatsAppOrderLink(orderDetails);

    // Open WhatsApp
    window.open(whatsappLink, "_blank");

    // Clear cart and redirect
    clearCart();
    router.push(`/commande/confirmation?commande=${orderNumber}`);
  };

  if (!isMounted) {
    return (
      <section style={{ padding: "60px 20px", textAlign: "center" }}>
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
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section
        style={{
          padding: "clamp(60px, 10vh, 120px) 20px",
          textAlign: "center",
          maxWidth: "500px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "32px",
            marginBottom: "20px",
          }}
        >
          Votre panier est vide
        </h1>
        <p
          style={{
            color: "var(--wm-ink2)",
            marginBottom: "32px",
          }}
        >
          Ajoutez des articles à votre panier avant de passer commande.
        </p>
        <Link
          href="/catalogue"
          className="btn-primary"
          style={{ textDecoration: "none" }}
        >
          Voir la collection
        </Link>
      </section>
    );
  }

  return (
    <section
      style={{
        padding: "clamp(20px, 3vw, 40px) clamp(16px, 3vw, 44px) clamp(60px, 9vh, 120px)",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "40px" }}>
        <span className="section-eyebrow">Étape finale</span>
        <h1
          style={{
            fontFamily: "var(--font-cormorant)",
            fontWeight: 500,
            fontSize: "clamp(32px, 4vw, 48px)",
            lineHeight: 1,
            margin: "12px 0 0",
          }}
        >
          Finalisez votre{" "}
          <em style={{ fontStyle: "italic", color: "var(--wm-rust)" }}>
            commande
          </em>
        </h1>
        <p
          style={{
            maxWidth: "500px",
            margin: "18px 0 0",
            fontSize: "15px",
            lineHeight: 1.7,
            color: "var(--wm-ink2)",
            fontWeight: 300,
          }}
        >
          Renseignez vos coordonnées. Votre commande sera envoyée directement sur
          WhatsApp, prête à être confirmée.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.3fr 1fr",
          gap: "clamp(30px, 5vw, 60px)",
          maxWidth: "1200px",
          alignItems: "start",
        }}
        className="checkout-layout"
      >
        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          {/* Section 1: Personal Info */}
          <div
            style={{
              border: "1px solid var(--wm-line)",
              padding: "clamp(20px, 3vw, 32px)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "24px" }}>
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  background: "var(--wm-ink)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <User size={18} style={{ color: "var(--wm-paper)" }} />
              </div>
              <div>
                <h2 style={{ fontSize: "16px", fontWeight: 600, margin: 0 }}>
                  Vos informations
                </h2>
                <p style={{ fontSize: "13px", color: "var(--wm-muted)", margin: 0 }}>
                  Pour vous contacter
                </p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div>
                <label style={labelStyle}>Prénom *</label>
                <input
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  placeholder="Marie"
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Nom *</label>
                <input
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  placeholder="Kouassi"
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Téléphone WhatsApp *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+225 05 00 00 00 00"
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Email (optionnel)</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@exemple.com"
                  style={inputStyle}
                />
              </div>
            </div>
          </div>

          {/* Section 2: Address */}
          <div
            style={{
              border: "1px solid var(--wm-line)",
              padding: "clamp(20px, 3vw, 32px)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "24px" }}>
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  background: "var(--wm-ink)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <MapPin size={18} style={{ color: "var(--wm-paper)" }} />
              </div>
              <div>
                <h2 style={{ fontSize: "16px", fontWeight: 600, margin: 0 }}>
                  Adresse de livraison
                </h2>
                <p style={{ fontSize: "13px", color: "var(--wm-muted)", margin: 0 }}>
                  Où devons-nous livrer ?
                </p>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <label style={labelStyle}>Adresse complète *</label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Quartier, rue, numéro..."
                  style={inputStyle}
                />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={labelStyle}>Ville *</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="Abidjan"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Pays</label>
                  <input
                    type="text"
                    value="Côte d'Ivoire"
                    disabled
                    style={{ ...inputStyle, color: "var(--wm-muted)" }}
                  />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Instructions (optionnel)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Point de repère, code, instructions particulières..."
                  rows={3}
                  style={{ ...inputStyle, resize: "vertical" }}
                />
              </div>
            </div>
          </div>

          {/* Section 3: Shipping */}
          <div
            style={{
              border: "1px solid var(--wm-line)",
              padding: "clamp(20px, 3vw, 32px)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "24px" }}>
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  background: "var(--wm-ink)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Truck size={18} style={{ color: "var(--wm-paper)" }} />
              </div>
              <div>
                <h2 style={{ fontSize: "16px", fontWeight: 600, margin: 0 }}>
                  Mode de livraison
                </h2>
                <p style={{ fontSize: "13px", color: "var(--wm-muted)", margin: 0 }}>
                  Choisissez votre zone
                </p>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {SHIPPING_OPTIONS.map((option) => (
                <label
                  key={option.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "16px",
                    border: `1px solid ${selectedShipping.id === option.id ? "var(--wm-rust)" : "var(--wm-line)"}`,
                    background: selectedShipping.id === option.id ? "rgba(166, 67, 42, 0.04)" : "transparent",
                    cursor: "pointer",
                    transition: "all 0.3s",
                  }}
                >
                  <div
                    style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      border: `2px solid ${selectedShipping.id === option.id ? "var(--wm-rust)" : "var(--wm-muted)"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {selectedShipping.id === option.id && (
                      <div
                        style={{
                          width: "10px",
                          height: "10px",
                          borderRadius: "50%",
                          background: "var(--wm-rust)",
                        }}
                      />
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "14px", fontWeight: 600 }}>{option.label}</div>
                    <div style={{ fontSize: "12px", color: "var(--wm-muted)" }}>
                      {option.description}
                    </div>
                  </div>
                  <div style={{ fontSize: "14px", fontWeight: 600 }}>
                    {formatPrice(option.price)}
                  </div>
                  <input
                    type="radio"
                    name="shipping"
                    checked={selectedShipping.id === option.id}
                    onChange={() => setSelectedShipping(option)}
                    style={{ display: "none" }}
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Section 4: Payment */}
          <div
            style={{
              border: "1px solid var(--wm-line)",
              padding: "clamp(20px, 3vw, 32px)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "24px" }}>
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  background: "var(--wm-ink)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CreditCard size={18} style={{ color: "var(--wm-paper)" }} />
              </div>
              <div>
                <h2 style={{ fontSize: "16px", fontWeight: 600, margin: 0 }}>
                  Mode de paiement
                </h2>
                <p style={{ fontSize: "13px", color: "var(--wm-muted)", margin: 0 }}>
                  Comment souhaitez-vous payer ?
                </p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "14px",
                    border: `1px solid ${selectedPayment === method.id ? "var(--wm-rust)" : "var(--wm-line)"}`,
                    background: selectedPayment === method.id ? "rgba(166, 67, 42, 0.04)" : "transparent",
                    cursor: "pointer",
                    transition: "all 0.3s",
                  }}
                >
                  <div
                    style={{
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      border: `2px solid ${selectedPayment === method.id ? "var(--wm-rust)" : "var(--wm-muted)"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {selectedPayment === method.id && (
                      <div
                        style={{
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          background: "var(--wm-rust)",
                        }}
                      />
                    )}
                  </div>
                  <span style={{ fontSize: "13px", fontWeight: 500 }}>{method.label}</span>
                  <input
                    type="radio"
                    name="payment"
                    checked={selectedPayment === method.id}
                    onChange={() => setSelectedPayment(method.id)}
                    style={{ display: "none" }}
                  />
                </label>
              ))}
            </div>

            {/* Info collapse */}
            <div style={{ marginTop: "20px", border: "1px solid var(--wm-line)", background: "var(--wm-paper2)" }}>
              <button
                type="button"
                onClick={() => setShowInfo(!showInfo)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--wm-ink)",
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <ShieldCheck size={16} style={{ color: "var(--wm-gold)" }} />
                  À lire avant de valider
                </span>
                <ChevronDown
                  size={16}
                  style={{
                    transform: showInfo ? "rotate(180deg)" : "none",
                    transition: "transform 0.3s",
                  }}
                />
              </button>
              {showInfo && (
                <div style={{ padding: "0 14px 14px", fontSize: "13px", color: "var(--wm-ink2)", lineHeight: 1.6 }}>
                  <p>
                    <strong>Clientèle sérieuse uniquement.</strong> Ne validez que si vous êtes prêt(e) à recevoir et payer votre commande.
                  </p>
                  <p style={{ marginTop: "12px" }}>
                    Nous vous appelons 1 à 2 fois pour planifier la livraison. Merci de surveiller vos appels.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              background: "var(--wm-ink)",
              color: "var(--wm-paper)",
              padding: "20px 32px",
              fontSize: "13px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              fontWeight: 600,
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
              transition: "all 0.3s",
            }}
          >
            {loading ? (
              "Envoi en cours..."
            ) : (
              <>
                Confirmer — {formatPrice(total)}
                <MessageCircle size={18} />
              </>
            )}
          </button>
        </form>

        {/* Summary Sidebar */}
        <div
          style={{
            position: "sticky",
            top: "120px",
          }}
        >
          <div
            style={{
              border: "1px solid var(--wm-line)",
              background: "var(--wm-paper2)",
              padding: "clamp(20px, 3vw, 28px)",
            }}
          >
            <h3
              style={{
                fontSize: "11px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 600,
                marginBottom: "20px",
                color: "var(--wm-gold)",
              }}
            >
              Récapitulatif
            </h3>

            {/* Items */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "20px" }}>
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  style={{ display: "flex", gap: "12px" }}
                >
                  <div
                    style={{
                      width: "60px",
                      height: "75px",
                      position: "relative",
                      background: "var(--wm-paper)",
                      flexShrink: 0,
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      style={{ objectFit: "cover", objectPosition: "center 18%" }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: "-6px",
                        right: "-6px",
                        width: "20px",
                        height: "20px",
                        background: "var(--wm-ink)",
                        color: "var(--wm-paper)",
                        borderRadius: "50%",
                        fontSize: "10px",
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {item.quantity}
                    </span>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: "var(--font-cormorant)",
                        fontSize: "17px",
                        lineHeight: 1.1,
                      }}
                    >
                      {item.name}
                    </div>
                    <div style={{ fontSize: "11px", color: "var(--wm-muted)", marginTop: "4px" }}>
                      Taille {item.size}
                    </div>
                    <div style={{ fontSize: "13px", fontWeight: 600, marginTop: "6px" }}>
                      {formatPrice(item.price * item.quantity)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div
              style={{
                borderTop: "1px solid var(--wm-line)",
                paddingTop: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontSize: "14px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--wm-muted)" }}>Sous-total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--wm-muted)" }}>Livraison</span>
                <span>{formatPrice(selectedShipping.price)}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingTop: "12px",
                  borderTop: "1px solid var(--wm-ink)",
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "22px",
                }}
              >
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>

          {/* Reassurance */}
          <div
            style={{
              marginTop: "20px",
              border: "1px solid var(--wm-line)",
              padding: "20px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                { icon: MessageCircle, text: "Commande via WhatsApp" },
                { icon: Truck, text: "Livraison sous 48h à Abidjan" },
                { icon: ShieldCheck, text: "Qualité vérifiée" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <Icon size={16} style={{ color: "var(--wm-gold)", flexShrink: 0 }} />
                  <span style={{ fontSize: "13px", color: "var(--wm-ink2)" }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .checkout-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "11px",
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color: "var(--wm-muted)",
  marginBottom: "8px",
  fontWeight: 600,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "14px 16px",
  border: "1px solid var(--wm-line)",
  background: "var(--wm-paper)",
  fontSize: "14px",
  fontFamily: "var(--font-manrope)",
  outline: "none",
};
