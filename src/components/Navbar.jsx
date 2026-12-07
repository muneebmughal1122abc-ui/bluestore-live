"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function Navbar() {
  const pathname = usePathname();
  const app = useApp() || {};
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const rawCart = app.cartCount ?? app.cart?.length ?? 0;
  const cartCount = typeof rawCart === "object" ? 0 : Number(rawCart) || 0;
  const theme = app.theme || "light";

  const handleToggleTheme = () => {
    if (typeof app.toggleTheme === "function") {
      app.toggleTheme();
    } else if (typeof document !== "undefined") {
      const root = document.documentElement;
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
    }
  };

  const handleClearCart = () => {
    if (typeof app.clearCart === "function") {
      app.clearCart();
    } else if (typeof app.setCart === "function") {
      app.setCart([]);
    }
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="brand-logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="2" y="2" width="20" height="20" rx="6" fill="currentColor" opacity="0.16" />
              <path
                d="M7 12.5L10.5 16L17.5 8.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand-text">
            Blue<span>Store</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Main Navigation">
          <Link
            href="/"
            className={`nav-link ${pathname === "/" ? "active" : ""}`}
          >
            Home
          </Link>
          <Link
            href="/brands"
            className={`nav-link ${pathname?.startsWith("/brands") ? "active" : ""}`}
          >
            Brands
          </Link>
          <Link
            href="/categories"
            className={`nav-link ${pathname?.startsWith("/categories") ? "active" : ""}`}
          >
            Categories
          </Link>
        </nav>

        <div className="nav-actions">
          <div className="cart-badge">Cart: {cartCount}</div>
          <button type="button" className="theme-btn" onClick={handleToggleTheme}>
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>

          {/* 3-Dot Action Menu */}
          <div className="more-menu-wrap" ref={menuRef}>
            <button
              type="button"
              className="three-dot-btn"
              aria-label="More options"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="5" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="12" cy="19" r="2" />
              </svg>
            </button>

            {menuOpen && (
              <div className="three-dot-dropdown" role="menu">
                <div className="dropdown-header">
                  <span>Quick Actions</span>
                  <span className="dropdown-pill">{cartCount} in cart</span>
                </div>

                <Link
                  href="/"
                  className="dropdown-item"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                >
                  All Products
                </Link>
                <Link
                  href="/brands"
                  className="dropdown-item"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                >
                  Explore Brands
                </Link>
                <Link
                  href="/categories"
                  className="dropdown-item"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                >
                  Browse Categories
                </Link>

                <button
                  type="button"
                  className="dropdown-item"
                  role="menuitem"
                  onClick={() => {
                    handleToggleTheme();
                    setMenuOpen(false);
                  }}
                >
                  Switch to {theme === "dark" ? "Light" : "Dark"} Theme
                </button>

                {cartCount > 0 && (
                  <button
                    type="button"
                    className="dropdown-item danger"
                    role="menuitem"
                    onClick={handleClearCart}
                  >
                    Clear Cart ({cartCount})
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}