"use client";

import { getBestSellers } from "@/lib/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { QuickViewModal } from "@/components/ui/QuickViewModal";
import { useState } from "react";
import type { Product } from "@/stores/cart-store";

export function BestSellersSection() {
  const bestSellers = getBestSellers();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  return (
    <section
      style={{
        background: "var(--wm-paper2)",
        padding: "clamp(64px, 10vh, 130px) clamp(16px, 3vw, 44px)",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "52px" }}>
        <span className="section-eyebrow">Les plus désirées</span>
        <h2 className="section-title">Best-sellers</h2>
      </div>

      {/* Grid */}
      <div
        className="products-grid"
        style={{ maxWidth: "1400px", margin: "0 auto" }}
      >
        {bestSellers.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={() => setQuickViewProduct(product)}
          />
        ))}
      </div>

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
