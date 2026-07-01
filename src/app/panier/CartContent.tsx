"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/stores/cart-store";
import { formatPrice } from "@/lib/products";

export default function CartContent() {
  const { items, updateQuantity, removeItem, getTotal, clearCart } =
    useCartStore();
  const total = getTotal();

  return (
    <section
      style={{
        padding: "clamp(20px, 3vw, 50px) clamp(16px, 3vw, 44px) clamp(60px, 9vh, 120px)",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "50px" }}>
        <span className="section-eyebrow">Panier</span>
        <h1
          style={{
            fontFamily: "var(--font-cormorant)",
            fontWeight: 500,
            fontSize: "clamp(38px, 5vw, 64px)",
            lineHeight: 1,
            margin: "16px 0 0",
          }}
        >
          Votre{" "}
          <em style={{ fontStyle: "italic", color: "var(--wm-rust)" }}>
            sélection
          </em>
        </h1>
      </div>

      {/* Empty State */}
      {items.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "80px 20px",
            maxWidth: "500px",
            margin: "0 auto",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "26px",
              color: "var(--wm-ink2)",
              marginBottom: "30px",
            }}
          >
            Votre panier est vide.
          </p>
          <Link
            href="/catalogue"
            className="btn-primary"
            style={{ textDecoration: "none" }}
          >
            Découvrir la collection
          </Link>
        </div>
      )}

      {/* Cart Content */}
      {items.length > 0 && (
        <div
          className="cart-grid"
          style={{ maxWidth: "1200px", margin: "0 auto" }}
        >
          {/* Items */}
          <div>
            {/* Header row */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1fr 1fr 1fr auto",
                gap: "16px",
                padding: "0 0 14px",
                borderBottom: "1px solid var(--wm-ink)",
                fontSize: "10px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 600,
                color: "var(--wm-muted)",
              }}
              className="desktop-only"
            >
              <span>Produit</span>
              <span>Taille</span>
              <span>Quantité</span>
              <span style={{ textAlign: "right" }}>Prix</span>
              <span></span>
            </div>

            {/* Items */}
            {items.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1fr 1fr 1fr auto",
                  gap: "16px",
                  alignItems: "center",
                  padding: "24px 0",
                  borderBottom: "1px solid var(--wm-line)",
                }}
              >
                {/* Product */}
                <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                  <div
                    style={{
                      width: "80px",
                      height: "100px",
                      flex: "none",
                      position: "relative",
                      background: "var(--wm-paper2)",
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      style={{ objectFit: "cover", objectPosition: "center 18%" }}
                    />
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "10px",
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        color: "var(--wm-gold)",
                        fontWeight: 600,
                      }}
                    >
                      {item.category}
                    </div>
                    <Link
                      href={`/produit/${item.id}`}
                      style={{
                        fontFamily: "var(--font-cormorant)",
                        fontSize: "22px",
                        lineHeight: 1.1,
                        color: "var(--wm-ink)",
                        textDecoration: "none",
                        display: "block",
                        marginTop: "4px",
                      }}
                    >
                      {item.name}
                    </Link>
                  </div>
                </div>

                {/* Size */}
                <div style={{ fontSize: "14px" }}>{item.size}</div>

                {/* Quantity */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    border: "1px solid var(--wm-line)",
                    width: "fit-content",
                  }}
                >
                  <button
                    onClick={() => updateQuantity(item.id, item.size, -1)}
                    style={{
                      cursor: "pointer",
                      background: "none",
                      border: "none",
                      width: "32px",
                      height: "32px",
                      fontSize: "14px",
                    }}
                  >
                    −
                  </button>
                  <span
                    style={{
                      minWidth: "24px",
                      textAlign: "center",
                      fontSize: "13px",
                      fontWeight: 600,
                    }}
                  >
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.size, 1)}
                    style={{
                      cursor: "pointer",
                      background: "none",
                      border: "none",
                      width: "32px",
                      height: "32px",
                      fontSize: "14px",
                    }}
                  >
                    +
                  </button>
                </div>

                {/* Price */}
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    textAlign: "right",
                  }}
                >
                  {formatPrice(item.price * item.quantity)}
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeItem(item.id, item.size)}
                  style={{
                    cursor: "pointer",
                    background: "none",
                    border: "none",
                    fontSize: "18px",
                    color: "var(--wm-muted)",
                    padding: "6px",
                  }}
                  aria-label="Retirer"
                >
                  ×
                </button>
              </div>
            ))}

            {/* Clear cart */}
            <div style={{ marginTop: "24px" }}>
              <button
                onClick={clearCart}
                style={{
                  cursor: "pointer",
                  background: "none",
                  border: "none",
                  fontSize: "11px",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--wm-muted)",
                  borderBottom: "1px solid var(--wm-line)",
                  padding: "0 0 3px",
                }}
              >
                Vider le panier
              </button>
            </div>
          </div>

          {/* Summary */}
          <div
            style={{
              background: "var(--wm-paper2)",
              padding: "clamp(28px, 3vw, 40px)",
            }}
          >
            <h2
              style={{
                fontSize: "12px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontWeight: 600,
                margin: "0 0 28px",
              }}
            >
              Récapitulatif
            </h2>

            {/* Items summary */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                paddingBottom: "22px",
                borderBottom: "1px solid var(--wm-line)",
              }}
            >
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "13px",
                    color: "var(--wm-ink2)",
                  }}
                >
                  <span>
                    {item.quantity}× {item.name}
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            {/* Shipping */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "18px 0",
                borderBottom: "1px solid var(--wm-line)",
                fontSize: "13px",
              }}
            >
              <span>Livraison</span>
              <span style={{ color: "var(--wm-rust)", fontWeight: 600 }}>
                {total >= 100000 ? "Gratuite" : "2 500 FCFA"}
              </span>
            </div>

            {/* Total */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "22px 0 0",
                fontFamily: "var(--font-cormorant)",
                fontSize: "26px",
              }}
            >
              <span>Total</span>
              <span>
                {formatPrice(total + (total >= 100000 ? 0 : 2500))}
              </span>
            </div>

            {/* Actions */}
            <Link
              href="/commande"
              style={{
                display: "block",
                width: "100%",
                textAlign: "center",
                marginTop: "28px",
                cursor: "pointer",
                background: "var(--wm-ink)",
                color: "var(--wm-paper)",
                border: "none",
                padding: "18px",
                fontFamily: "var(--font-manrope)",
                fontSize: "11px",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Passer commande
            </Link>

            {/* Info */}
            <div
              style={{
                marginTop: "22px",
                fontSize: "12px",
                color: "var(--wm-muted)",
                lineHeight: 1.6,
                textAlign: "center",
              }}
            >
              Paiement Wave, Orange Money, MTN Money
              <br />
              ou à la livraison.
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
