"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/stores/cart-store";
import { formatPrice } from "@/lib/products";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, getTotal } =
    useCartStore();

  if (!isOpen) return null;

  const total = getTotal();
  const whatsappMessage = encodeURIComponent(
    `Bonjour WOOMAAN, je souhaite commander : ${items
      .map((i) => `${i.quantity}× ${i.name} (T. ${i.size})`)
      .join(", ")}. Total : ${formatPrice(total)}`
  );

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 300,
        animation: "wmFade 0.3s ease both",
      }}
    >
      {/* Backdrop */}
      <div
        onClick={closeCart}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(33, 27, 20, 0.42)",
          backdropFilter: "blur(2px)",
        }}
      />

      {/* Drawer */}
      <aside
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          height: "100%",
          width: "min(420px, 92vw)",
          background: "var(--wm-paper)",
          display: "flex",
          flexDirection: "column",
          boxShadow: "-20px 0 60px rgba(33, 27, 20, 0.2)",
          animation: "wmSlideIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "24px 26px",
            borderBottom: "1px solid var(--wm-line)",
          }}
        >
          <span
            style={{
              fontSize: "12px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Panier ({items.reduce((s, i) => s + i.quantity, 0)})
          </span>
          <button
            onClick={closeCart}
            style={{
              cursor: "pointer",
              background: "none",
              border: "none",
              fontSize: "22px",
              color: "var(--wm-ink)",
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        {/* Empty State */}
        {items.length === 0 && (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "40px",
              textAlign: "center",
              gap: "18px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "24px",
                color: "var(--wm-ink2)",
                margin: 0,
              }}
            >
              Votre panier est vide.
            </p>
            <Link
              href="/catalogue"
              onClick={closeCart}
              style={{
                cursor: "pointer",
                background: "var(--wm-ink)",
                color: "var(--wm-paper)",
                border: "none",
                padding: "15px 28px",
                fontSize: "11px",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Voir la boutique
            </Link>
          </div>
        )}

        {/* Items */}
        {items.length > 0 && (
          <>
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "10px 26px",
              }}
            >
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  style={{
                    display: "flex",
                    gap: "14px",
                    padding: "18px 0",
                    borderBottom: "1px solid var(--wm-line)",
                  }}
                >
                  <div
                    style={{
                      width: "66px",
                      height: "86px",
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
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: "var(--font-cormorant)",
                        fontSize: "19px",
                        lineHeight: 1.05,
                      }}
                    >
                      {item.name}
                    </div>
                    <div
                      style={{
                        fontSize: "11px",
                        color: "var(--wm-muted)",
                        marginTop: "4px",
                      }}
                    >
                      Taille {item.size}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: "10px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          border: "1px solid var(--wm-line)",
                        }}
                      >
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.size, -1)
                          }
                          style={{
                            cursor: "pointer",
                            background: "none",
                            border: "none",
                            width: "28px",
                            height: "28px",
                            fontSize: "14px",
                          }}
                        >
                          −
                        </button>
                        <span
                          style={{
                            minWidth: "20px",
                            textAlign: "center",
                            fontSize: "12px",
                            fontWeight: 600,
                          }}
                        >
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.size, 1)
                          }
                          style={{
                            cursor: "pointer",
                            background: "none",
                            border: "none",
                            width: "28px",
                            height: "28px",
                            fontSize: "14px",
                          }}
                        >
                          +
                        </button>
                      </div>
                      <span style={{ fontSize: "13px", fontWeight: 600 }}>
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                    <button
                      onClick={() => removeItem(item.id, item.size)}
                      style={{
                        cursor: "pointer",
                        background: "none",
                        border: "none",
                        fontSize: "10px",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "var(--wm-muted)",
                        borderBottom: "1px solid var(--wm-line)",
                        marginTop: "8px",
                        padding: 0,
                      }}
                    >
                      Retirer
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div
              style={{
                padding: "22px 26px",
                borderTop: "1px solid var(--wm-ink)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "22px",
                  marginBottom: "18px",
                }}
              >
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <Link
                href="/commande"
                onClick={closeCart}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "center",
                  cursor: "pointer",
                  background: "var(--wm-ink)",
                  color: "var(--wm-paper)",
                  border: "none",
                  padding: "17px",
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
              <Link
                href="/panier"
                onClick={closeCart}
                style={{
                  display: "block",
                  textAlign: "center",
                  marginTop: "10px",
                  padding: "15px",
                  border: "1px solid var(--wm-line)",
                  textDecoration: "none",
                  color: "var(--wm-ink)",
                  fontSize: "11px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                Voir le panier
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
