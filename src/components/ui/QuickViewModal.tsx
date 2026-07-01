"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore, type Product } from "@/stores/cart-store";
import { formatPrice } from "@/lib/products";

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addItem } = useCartStore();

  const handleAddToCart = () => {
    addItem(product, "M", 1);
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 320,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        animation: "wmFade 0.3s ease both",
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(33, 27, 20, 0.5)",
          backdropFilter: "blur(3px)",
        }}
      />

      {/* Modal */}
      <div
        style={{
          position: "relative",
          background: "var(--wm-paper)",
          width: "min(860px, 96vw)",
          maxHeight: "92vh",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          overflow: "hidden",
          animation: "wmScale 0.4s cubic-bezier(0.22, 1, 0.36, 1) both",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            right: "14px",
            top: "12px",
            zIndex: 2,
            cursor: "pointer",
            background: "rgba(250, 246, 239, 0.9)",
            border: "none",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            fontSize: "20px",
            lineHeight: 1,
          }}
        >
          ×
        </button>

        {/* Image */}
        <div
          style={{
            background: "var(--wm-paper2)",
            aspectRatio: "4/5",
            position: "relative",
          }}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            style={{ objectFit: "cover", objectPosition: "center 18%" }}
          />
        </div>

        {/* Content */}
        <div
          style={{
            padding: "clamp(24px, 3vw, 44px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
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
            {product.category}
          </div>
          <h3
            style={{
              fontFamily: "var(--font-cormorant)",
              fontWeight: 500,
              fontSize: "clamp(28px, 3vw, 42px)",
              lineHeight: 1,
              margin: "12px 0 0",
            }}
          >
            {product.name}
          </h3>
          <div
            style={{
              fontSize: "19px",
              fontWeight: 600,
              margin: "16px 0 0",
            }}
          >
            {formatPrice(product.price)}
          </div>
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.7,
              color: "var(--wm-ink2)",
              fontWeight: 300,
              margin: "18px 0 0",
            }}
          >
            {product.material}. Coupe ajustée, finitions main, façonné à
            Abidjan.
          </p>
          <button
            onClick={handleAddToCart}
            style={{
              cursor: "pointer",
              marginTop: "28px",
              background: "var(--wm-ink)",
              color: "var(--wm-paper)",
              border: "none",
              padding: "17px",
              fontFamily: "var(--font-manrope)",
              fontSize: "11px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              fontWeight: 600,
              transition: "background 0.4s",
            }}
          >
            Ajouter au panier
          </button>
          <Link
            href={`/produit/${product.id}`}
            onClick={onClose}
            style={{
              cursor: "pointer",
              marginTop: "10px",
              background: "none",
              border: "none",
              borderBottom: "1px solid var(--wm-ink)",
              alignSelf: "center",
              padding: "8px 2px",
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 600,
              color: "var(--wm-ink)",
              textDecoration: "none",
            }}
          >
            Voir la fiche complète →
          </Link>
        </div>
      </div>
    </div>
  );
}
