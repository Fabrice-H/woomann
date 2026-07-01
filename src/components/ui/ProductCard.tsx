"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore, type Product } from "@/stores/cart-store";
import { formatPrice } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  onQuickView?: () => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addItem, toggleWishlist, isWished } = useCartStore();
  const wished = isWished(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, "M", 1);
  };

  const handleToggleWish = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.();
  };

  return (
    <div className="product-card">
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          aspectRatio: "3/4",
          background: "var(--wm-card)",
        }}
      >
        <Link href={`/produit/${product.id}`}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            style={{
              objectFit: "cover",
              objectPosition: "center 18%",
              transition: "transform 1s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="product-image"
          />
        </Link>

        {/* Badge */}
        {product.badge && (
          <span
            style={{
              position: "absolute",
              left: "14px",
              top: "14px",
              background: "var(--wm-ink)",
              color: "var(--wm-paper)",
              fontSize: "9.5px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              padding: "6px 10px",
              fontWeight: 600,
            }}
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist button */}
        <button
          onClick={handleToggleWish}
          className="wishlist-btn"
          aria-label={wished ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          <span style={{ color: wished ? "var(--wm-rust)" : "var(--wm-ink)" }}>
            {wished ? "♥" : "♡"}
          </span>
        </button>

        {/* Actions overlay */}
        <div className="product-actions">
          <button onClick={handleQuickView} className="quick-view-btn">
            Aperçu
          </button>
          <button onClick={handleAddToCart} className="add-to-cart-btn">
            Ajouter
          </button>
        </div>
      </div>

      {/* Product info */}
      <div
        style={{
          padding: "16px 2px 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: "10px",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "9.5px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--wm-muted)",
              marginBottom: "5px",
            }}
          >
            {product.category}
          </div>
          <Link
            href={`/produit/${product.id}`}
            style={{
              cursor: "pointer",
              fontFamily: "var(--font-cormorant)",
              fontSize: "21px",
              lineHeight: 1.05,
              color: "var(--wm-ink)",
              textDecoration: "none",
            }}
          >
            {product.name}
          </Link>
        </div>
        <div style={{ fontSize: "13px", fontWeight: 600, whiteSpace: "nowrap" }}>
          {formatPrice(product.price)}
        </div>
      </div>
    </div>
  );
}
