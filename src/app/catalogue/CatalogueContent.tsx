"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/ui/ProductCard";
import { QuickViewModal } from "@/components/ui/QuickViewModal";
import { products, categories } from "@/lib/products";
import type { Product } from "@/stores/cart-store";

export default function CatalogueContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("cat") || "Tout";
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const filteredProducts =
    activeCategory === "Tout"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section style={{ padding: "0 clamp(16px, 3vw, 44px) clamp(60px, 9vh, 120px)" }}>
      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "50px",
        }}
      >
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

      {/* Filters */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: "44px",
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={activeCategory === cat ? "filter-btn-active" : "filter-btn"}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div
        className="products-grid"
        style={{ maxWidth: "1400px", margin: "0 auto" }}
      >
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={() => setQuickViewProduct(product)}
          />
        ))}
      </div>

      {/* Empty state */}
      {filteredProducts.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "80px 20px",
            color: "var(--wm-muted)",
          }}
        >
          <p>Aucun produit dans cette catégorie.</p>
        </div>
      )}

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </section>
  );
}
