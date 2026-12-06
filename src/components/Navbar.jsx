"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";

function NavbarContent() {
  const pathname = usePathname();
  const { theme, toggleTheme, cartCount } = useApp();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="brand-logo">
          Blue<span>Store</span>
        </Link>

        <nav className="nav-links" aria-label="Main Navigation">
          <Link href="/" className={`nav-link ${pathname === "/" ? "active" : ""}`}>
            Home
          </Link>
          <Link href="/brands" className={`nav-link ${pathname === "/brands" ? "active" : ""}`}>
            Brands
          </Link>
          <Link href="/categories" className={`nav-link ${pathname === "/categories" ? "active" : ""}`}>
            Categories
          </Link>
        </nav>

        <div className="nav-actions">
          <div className="cart-badge">
            Cart: <strong>{cartCount}</strong>
          </div>
          <button type="button" className="theme-btn" onClick={toggleTheme}>
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={<header className="navbar" />}>
      <NavbarContent />
    </Suspense>
  );
}