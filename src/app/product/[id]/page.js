"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { products } from "@/data/products";
import { useApp } from "@/context/AppContext";

export default function ProductDetailsPage() {
  const params = useParams();
  const app = useApp() || {};
  const [qty, setQty] = useState(1);
  const [addedMsg, setAddedMsg] = useState(false);

  const product = (products || []).find(
    (p) => String(p.id ?? p._id ?? p.slug) === String(params?.id)
  );

  if (!product) {
    return (
      <main className="container">
        <div className="empty-box">
          <h2>Product not found</h2>
          <Link href="/" className="pd-buy-btn">
            Back to Store
          </Link>
        </div>
      </main>
    );
  }

  const title = product.name || product.title;
  const brand = product.brand || "BlueStore";
  const category = product.category || "Tech";
  const price = Number(product.price || 0).toFixed(2);
  const image = product.image || product.thumbnail;
  const specs = product.specs || product.specifications || {};

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      if (typeof app.addToCart === "function") {
        app.addToCart(product);
      } else if (typeof app.setCart === "function") {
        app.setCart((prev = []) => [...prev, product]);
      }
    }
    setAddedMsg(true);
    setTimeout(() => setAddedMsg(false), 1800);
  };

  return (
    <main className="container">
      <div className="pd-breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/categories">{category}</Link>
        <span>/</span>
        <span className="current">{title}</span>
      </div>

      {/* Left Details + Right Image Split Grid */}
      <section className="pd-showcase">
        {/* LEFT SIDE: Details, Actions & Specs */}
        <div className="pd-info">
          <div className="pd-badges">
            <span className="pd-brand-pill">{brand}</span>
            <span className="pd-cat-pill">{category}</span>
            <span className="pd-stock-pill">● In Stock</span>
          </div>

          <h1 className="pd-title">{title}</h1>

          <div className="pd-price-row">
            <span className="pd-price">${price}</span>
            <span className="pd-tax-note">Free Express Shipping</span>
          </div>

          <p className="pd-description">{product.description}</p>

          {/* Quantity & Action Buttons */}
          <div className="pd-controls">
            <div className="pd-qty-box">
              <button
                type="button"
                className="pd-qty-btn"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span className="pd-qty-val">{qty}</span>
              <button
                type="button"
                className="pd-qty-btn"
                onClick={() => setQty((q) => q + 1)}
              >
                +
              </button>
            </div>

            <button type="button" className="pd-cart-btn" onClick={handleAddToCart}>
              {addedMsg ? "✓ Added to Cart" : "Add to Cart"}
            </button>

            <button type="button" className="pd-buy-btn" onClick={handleAddToCart}>
              Buy Now
            </button>
          </div>

          {/* Specifications Grid */}
          {Object.keys(specs).length > 0 && (
            <div className="pd-specs-card">
              <h2 className="pd-specs-heading">Technical Specifications</h2>
              <div className="pd-specs-grid">
                {Object.entries(specs).map(([key, val]) => (
                  <div key={key} className="pd-spec-item">
                    <span className="pd-spec-key">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </span>
                    <span className="pd-spec-val">{String(val)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT SIDE: Sticky Product Image Frame */}
        <div className="pd-media-col">
          <div className="pd-image-frame">
            <img src={image} alt={title} />
          </div>
        </div>
      </section>
    </main>
  );
}