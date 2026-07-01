"use client";

import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useState, useEffect } from "react";
import { useCartStore } from "@/stores/cart-store";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { openCart, getItemCount, hasItems } = useCartStore();
  const itemCount = getItemCount();

  useEffect(() => {
    setIsMounted(true);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      id="wmHeader"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: isScrolled
          ? "14px clamp(20px, 4vw, 56px)"
          : "20px clamp(20px, 4vw, 56px)",
        transition: "background 0.5s ease, padding 0.5s ease, box-shadow 0.5s ease",
        background: isScrolled ? "rgba(244, 239, 230, 0.88)" : "transparent",
        backdropFilter: isScrolled ? "blur(12px)" : "none",
        boxShadow: isScrolled ? "0 1px 0 rgba(33, 27, 20, 0.10)" : "none",
      }}
    >
      {/* Navigation - Desktop */}
      <nav
        className="desktop-only"
        style={{
          display: "flex",
          gap: "30px",
          alignItems: "center",
          flex: 1,
        }}
      >
        <Link
          href="/catalogue"
          style={{
            cursor: "pointer",
            fontSize: "12px",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "var(--wm-ink)",
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          Boutique
        </Link>
        <Link
          href="/#lookbook"
          style={{
            cursor: "pointer",
            fontSize: "12px",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "var(--wm-ink)",
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          Lookbook
        </Link>
        <Link
          href="/#univers"
          style={{
            cursor: "pointer",
            fontSize: "12px",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "var(--wm-ink)",
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          Univers
        </Link>
      </nav>

      {/* Mobile menu button */}
      <button
        className="mobile-only"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Menu"
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "var(--wm-ink)",
          flex: 1,
        }}
      >
        {isMobileMenuOpen ? (
          <X style={{ width: 24, height: 24 }} />
        ) : (
          <Menu style={{ width: 24, height: 24 }} />
        )}
      </button>

      {/* Logo */}
      <Link
        href="/"
        style={{
          cursor: "pointer",
          flex: "0 0 auto",
          textAlign: "center",
          textDecoration: "none",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-manrope)",
            fontWeight: 600,
            fontSize: "clamp(19px, 2vw, 25px)",
            letterSpacing: "0.42em",
            paddingLeft: "0.42em",
            color: "var(--wm-ink)",
          }}
        >
          WOOMAAN
        </div>
        <div
          style={{
            fontSize: "8.5px",
            letterSpacing: "0.34em",
            textTransform: "uppercase",
            color: "var(--wm-gold)",
            marginTop: "3px",
          }}
        >
          Abidjan · Côte d&apos;Ivoire
        </div>
      </Link>

      {/* Actions */}
      <div
        style={{
          display: "flex",
          gap: "22px",
          alignItems: "center",
          flex: 1,
          justifyContent: "flex-end",
        }}
      >
        <Link
          href="/contact"
          className="desktop-only"
          style={{
            cursor: "pointer",
            fontSize: "12px",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "var(--wm-ink)",
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          Contact
        </Link>
        <button
          onClick={openCart}
          aria-label="Panier"
          style={{
            cursor: "pointer",
            position: "relative",
            background: "none",
            border: "none",
            color: "var(--wm-ink)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ShoppingBag style={{ width: 22, height: 22 }} strokeWidth={1.5} />
          {isMounted && hasItems() && (
            <span
              style={{
                position: "absolute",
                top: "-6px",
                right: "-8px",
                minWidth: "18px",
                height: "18px",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: "var(--wm-rust)",
                color: "#fff",
                borderRadius: "50%",
                fontSize: "10px",
                fontWeight: 600,
                padding: "0 4px",
              }}
            >
              {itemCount}
            </span>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div
          style={{
            position: "fixed",
            top: "60px",
            left: 0,
            right: 0,
            background: "var(--wm-paper)",
            borderBottom: "1px solid var(--wm-line)",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <Link
            href="/catalogue"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              fontSize: "12px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "var(--wm-ink)",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Boutique
          </Link>
          <Link
            href="/#lookbook"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              fontSize: "12px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "var(--wm-ink)",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Lookbook
          </Link>
          <Link
            href="/#univers"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              fontSize: "12px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "var(--wm-ink)",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Univers
          </Link>
          <Link
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              fontSize: "12px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "var(--wm-ink)",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}
