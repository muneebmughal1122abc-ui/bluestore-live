"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";

export default function ProductCard({ product }) {
  const app = useApp() || {};
  if (!product) return null;

  const id = product.id ?? product._id ?? product.slug;
  const title = product.name || product.title || "Product";
  const brand = product.brand || "BlueStore";
  const category = product.category || "Tech";
  const price = Number(product.price || 0).toFixed(2);
  const image = product.image || product.thumbnail || "/placeholder.png";
  const description =
    product.description || "Engineered for everyday performance and sleek modern setups.";

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof app.addToCart === "function") {
      app.addToCart(product);
    } else if (typeof app.setCart === "function") {
      app.setCart((prev = []) => [...prev, product]);
    }
  };

  return (
    <article className="product-card">
      <Link href={`/product/${id}`} className="card-media">
        <img src={image} alt={title} loading="lazy" />
        <span className="card-category-chip">{category}</span>
      </Link>

      <div className="card-body">
        <div className="card-meta">
          <span className="card-brand">{brand}</span>
          <span className="card-stock">In Stock</span>
        </div>

        <Link href={`/product/${id}`} className="card-title-link">
          <h3 className="card-title">{title}</h3>
        </Link>

        <p className="card-desc">{description}</p>

        <div className="card-footer">
          <div className="card-price-box">
            <span className="card-price-label">Price</span>
            <span className="card-price">${price}</span>
          </div>

          <div className="card-actions">
            <Link href={`/product/${id}`} className="card-details-btn">
              Details
            </Link>
            <button type="button" className="card-add-btn" onClick={handleAdd}>
              + Cart
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}