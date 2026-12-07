"use client";

import React, { useState, use, Suspense } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { useApp } from "@/context/AppContext";

function ProductDetailContent({ params }) {
  const resolvedParams = use(params);
  const productId = resolvedParams?.id;
  const app = useApp() || {};
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const product = (products || []).find(
    (item) => String(item.id ?? item._id ?? item.slug) === String(productId)
  );

  if (!product) {
    return (
      <main className="container">
        <div className="empty-box">
          <h2>Product Not Found</h2>
          <p>The item you are looking for is not available right now.</p>
          <Link href="/" className="pd-primary-btn">
            Back to Storefront
          </Link>
        </div>
      </main>
    );
  }

  const title = product.name || product.title || "Product";
  const brand = product.brand || "BlueStore";
  const category = product.category || "Electronics";
  const price = Number(product.price || 0).toFixed(2);
  const image = product.image || product.thumbnail || "/placeholder.png";
  const description =
    product.description ||
    "Precision-built hardware crafted for high performance, clean aesthetics, and daily reliability.";
  const specs = product.specs || product.specifications || {};

  const pushToCart = (count) => {
    for (let i = 0; i < count; i += 1) {
      if (typeof app.addToCart === "function") {
        app.addToCart(product);
      } else if (typeof app.setCart === "function") {
        app.setCart((prev = []) => [...prev, product]);
      }
    }
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <main className="container">
      <nav className="pd-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/brands">{brand}</Link>
        <span>/</span>
        <span className="current">{title}</span>
      </nav>

      <section className="pd-card-shell">
        <div className="pd-grid">
          {/* LEFT COLUMN: Product Visual */}
          <div className="pd-visual-col">
            <div className="pd-visual-box">
              <span className="pd-floating-cat">{category}</span>
              <img src={image} alt={title} />
            </div>
          </div>

          {/* RIGHT COLUMN: Product Info, Controls & Specs */}
          <div className="pd-details-col">
            <div className="pd-tag-row">
              <span className="pd-brand-badge">{brand}</span>
              <span className="pd-stock-badge">● In Stock & Ready</span>
            </div>

            <h1 className="pd-heading">{title}</h1>

            <div className="pd-price-block">
              <span className="pd-amount">${price}</span>
              <span className="pd-shipping-pill">Fast Delivery</span>
            </div>

            <p className="pd-copy">{description}</p>

            <div className="pd-action-row">
              <div className="pd-qty-pill">
                <button
                  type="button"
                  className="pd-qty-step"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                >
                  −
                </button>
                <span className="pd-qty-number">{qty}</span>
                <button
                  type="button"
                  className="pd-qty-step"
                  aria-label="Increase quantity"
                  onClick={() => setQty((prev) => prev + 1)}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="pd-primary-btn"
                onClick={() => pushToCart(qty)}
              >
                {addedFeedback ? "✓ Added to Cart" : "Add to Cart"}
              </button>

              <button
                type="button"
                className="pd-secondary-btn"
                onClick={() => pushToCart(qty)}
              >
                Buy Now
              </button>
            </div>

            {Object.keys(specs).length > 0 && (
              <div className="pd-specs-panel">
                <div className="pd-specs-top">
                  <h3>Specifications</h3>
                  <span>{Object.keys(specs).length} Highlights</span>
                </div>

                <div className="pd-specs-list">
                  {Object.entries(specs).map(([key, value]) => (
                    <div key={key} className="pd-spec-tile">
                      <span className="pd-spec-label">
                        {key.replace(/([A-Z])/g, " $1").trim()}
                      </span>
                      <strong className="pd-spec-value">{String(value)}</strong>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ProductDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <main className="container">
          <div className="empty-box">
            <p>Loading product details...</p>
          </div>
        </main>
      }
    >
      <ProductDetailContent params={params} />
    </Suspense>
  );
}