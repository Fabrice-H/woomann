"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore, type Product } from "@/stores/cart-store";
import { formatPrice, getSimilarProducts, sizes } from "@/lib/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { useToast } from "@/components/ui/Toast";

interface ProductDetailContentProps {
  product: Product;
}

export default function ProductDetailContent({
  product,
}: ProductDetailContentProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addItem, toggleWishlist, isWished } = useCartStore();
  const { showToast } = useToast();
  const wished = isWished(product.id);
  const similarProducts = getSimilarProducts(product.id, product.category);

  const handleAddToCart = () => {
    if (!selectedSize) {
      showToast("Veuillez sélectionner une taille");
      return;
    }
    addItem(product, selectedSize, quantity);
    showToast("Ajouté au panier ✓");
  };

  const handleToggleWish = () => {
    toggleWishlist(product.id);
    showToast(wished ? "Retiré des favoris" : "Ajouté aux favoris ♥");
  };

  return (
    <section
      style={{
        padding: "clamp(20px, 3vw, 50px) clamp(16px, 3vw, 44px) clamp(60px, 9vh, 120px)",
      }}
    >
      {/* Breadcrumb */}
      <nav
        style={{
          fontSize: "11px",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "var(--wm-muted)",
          marginBottom: "36px",
          display: "flex",
          gap: "10px",
          alignItems: "center",
        }}
      >
        <Link
          href="/"
          style={{ color: "var(--wm-muted)", textDecoration: "none" }}
        >
          Accueil
        </Link>
        <span>/</span>
        <Link
          href="/catalogue"
          style={{ color: "var(--wm-muted)", textDecoration: "none" }}
        >
          Boutique
        </Link>
        <span>/</span>
        <span style={{ color: "var(--wm-ink)" }}>{product.name}</span>
      </nav>

      {/* Product Grid */}
      <div
        className="product-detail-grid"
        style={{ maxWidth: "1300px", margin: "0 auto" }}
      >
        {/* Gallery */}
        <div>
          {/* Main Image */}
          <div
            style={{
              position: "relative",
              aspectRatio: "3/4",
              background: "var(--wm-card)",
              overflow: "hidden",
            }}
          >
            <Image
              src={product.gallery[selectedImage] || product.image}
              alt={product.name}
              fill
              style={{
                objectFit: "cover",
                objectPosition: "center 18%",
              }}
              priority
            />

            {/* Badge */}
            {product.badge && (
              <span
                style={{
                  position: "absolute",
                  left: "18px",
                  top: "18px",
                  background: "var(--wm-ink)",
                  color: "var(--wm-paper)",
                  fontSize: "10px",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  padding: "8px 12px",
                  fontWeight: 600,
                }}
              >
                {product.badge}
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.gallery.length > 1 && (
            <div
              style={{
                display: "flex",
                gap: "12px",
                marginTop: "16px",
              }}
            >
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  style={{
                    width: "72px",
                    height: "92px",
                    border:
                      idx === selectedImage
                        ? "2px solid var(--wm-ink)"
                        : "1px solid var(--wm-line)",
                    background: "var(--wm-card)",
                    padding: "2px",
                    cursor: "pointer",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={img}
                    alt={`${product.name} - ${idx + 1}`}
                    fill
                    style={{
                      objectFit: "cover",
                      objectPosition: "center 18%",
                    }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div style={{ padding: "clamp(0px, 2vw, 30px) 0" }}>
          {/* Category */}
          <div
            style={{
              fontSize: "10px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--wm-gold)",
              fontWeight: 600,
            }}
          >
            {product.category}
          </div>

          {/* Name */}
          <h1
            style={{
              fontFamily: "var(--font-cormorant)",
              fontWeight: 500,
              fontSize: "clamp(32px, 3.6vw, 50px)",
              lineHeight: 1,
              margin: "14px 0 0",
            }}
          >
            {product.name}
          </h1>

          {/* Price */}
          <div
            style={{
              fontSize: "22px",
              fontWeight: 600,
              margin: "22px 0 0",
            }}
          >
            {formatPrice(product.price)}
          </div>

          {/* Material */}
          <p
            style={{
              fontSize: "15px",
              lineHeight: 1.7,
              color: "var(--wm-ink2)",
              fontWeight: 300,
              margin: "22px 0 0",
              maxWidth: "460px",
            }}
          >
            {product.material}. Coupe ajustée, finitions main, façonné dans nos
            ateliers d&apos;Abidjan. Livraison Abidjan sous 48h.
          </p>

          {/* Size Selection */}
          <div style={{ marginTop: "34px" }}>
            <div
              style={{
                fontSize: "11px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 600,
                marginBottom: "14px",
              }}
            >
              Taille
            </div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={
                    selectedSize === size ? "size-btn-active" : "size-btn"
                  }
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div style={{ marginTop: "28px" }}>
            <div
              style={{
                fontSize: "11px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                fontWeight: 600,
                marginBottom: "14px",
              }}
            >
              Quantité
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid var(--wm-line)",
                width: "fit-content",
              }}
            >
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                style={{
                  cursor: "pointer",
                  background: "none",
                  border: "none",
                  width: "42px",
                  height: "42px",
                  fontSize: "18px",
                }}
              >
                −
              </button>
              <span
                style={{
                  minWidth: "36px",
                  textAlign: "center",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                style={{
                  cursor: "pointer",
                  background: "none",
                  border: "none",
                  width: "42px",
                  height: "42px",
                  fontSize: "18px",
                }}
              >
                +
              </button>
            </div>
          </div>

          {/* Actions */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              marginTop: "36px",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={handleAddToCart}
              style={{
                flex: 1,
                minWidth: "200px",
                cursor: "pointer",
                background: "var(--wm-ink)",
                color: "var(--wm-paper)",
                border: "none",
                padding: "18px",
                fontFamily: "var(--font-manrope)",
                fontSize: "12px",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                fontWeight: 600,
                transition: "background 0.4s",
              }}
            >
              Ajouter au panier
            </button>
            <button
              onClick={handleToggleWish}
              style={{
                cursor: "pointer",
                background: "none",
                border: "1px solid var(--wm-line)",
                width: "54px",
                height: "54px",
                fontSize: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              aria-label={
                wished ? "Retirer des favoris" : "Ajouter aux favoris"
              }
            >
              <span style={{ color: wished ? "var(--wm-rust)" : "var(--wm-ink)" }}>
                {wished ? "♥" : "♡"}
              </span>
            </button>
          </div>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/2250500438649?text=${encodeURIComponent(
              `Bonjour WOOMAAN, je suis intéressé(e) par : ${product.name} (${formatPrice(product.price)})`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "block",
              textAlign: "center",
              marginTop: "14px",
              padding: "16px",
              border: "1px solid var(--wm-line)",
              textDecoration: "none",
              color: "var(--wm-ink)",
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Commander via WhatsApp
          </a>

          {/* Info */}
          <div
            style={{
              marginTop: "36px",
              paddingTop: "28px",
              borderTop: "1px solid var(--wm-line)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                fontSize: "13px",
                color: "var(--wm-ink2)",
                marginBottom: "12px",
              }}
            >
              <span style={{ color: "var(--wm-gold)" }}>✦</span>
              Livraison gratuite à Abidjan dès 100 000 FCFA
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                fontSize: "13px",
                color: "var(--wm-ink2)",
                marginBottom: "12px",
              }}
            >
              <span style={{ color: "var(--wm-gold)" }}>✦</span>
              Paiement Wave, Orange Money, MTN Money
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                fontSize: "13px",
                color: "var(--wm-ink2)",
              }}
            >
              <span style={{ color: "var(--wm-gold)" }}>✦</span>
              Retouches offertes sous 7 jours
            </div>
          </div>
        </div>
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <div
          style={{
            marginTop: "clamp(80px, 12vh, 150px)",
            maxWidth: "1100px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-cormorant)",
              fontWeight: 500,
              fontSize: "clamp(26px, 3vw, 38px)",
              textAlign: "center",
              marginBottom: "40px",
            }}
          >
            Vous aimerez aussi
          </h2>
          <div className="similar-grid">
            {similarProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
