"use client";

import React, { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { useApp } from "@/context/AppContext";

const CATEGORIES = [
  "Laptops",
  "Audio",
  "Wearables",
  "Accessories",
  "Monitors",
  "Power",
  "Cameras",
  "Storage",
  "Lighting",
];

function CategoriesContent() {
  const [selectedCategory, setSelectedCategory] = useState("Laptops");
  const app = useApp() || {};

  const filteredProducts = useMemo(() => {
    const list = Array.isArray(products) ? products : [];
    return list.filter(
      (item) =>
        String(item.category || "").toLowerCase() ===
        String(selectedCategory).toLowerCase()
    );
  }, [selectedCategory]);

  const handleAdd = (product) => {
    if (typeof app.addToCart === "function") {
      app.addToCart(product);
    } else if (typeof app.setCart === "function") {
      app.setCart((prev = []) => [...prev, product]);
    }
  };

  return (
    <main className="container bluestore-page">
      <div className="bluestore-page-head">
        <h1 className="bluestore-page-title">Browse by Category</h1>
        <p className="bluestore-page-sub">
          Select a category pill below to view matching products.
        </p>
      </div>

      <div className="bluestore-pills-wrap" role="tablist" aria-label="Categories">
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`bluestore-pill ${active ? "is-active" : ""}`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <p className="bluestore-result-count">
        Showing <span>{filteredProducts.length}</span>{" "}
        {filteredProducts.length === 1 ? "product" : "products"} in{" "}
        <span>{selectedCategory}</span>
      </p>

      {filteredProducts.length === 0 ? (
        <div className="empty-box">
          <h3>No products in {selectedCategory}</h3>
          <p>Pick another category pill above to explore items.</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => {
            const id = product.id ?? product._id ?? product.slug;
            const title = product.name || product.title || "Product";
            const brand = product.brand || "BlueStore";
            const category = product.category || selectedCategory;
            const price = Number(product.price || 0).toFixed(2);
            const image =
              product.image || product.thumbnail || "/placeholder.png";
            const desc =
              product.description ||
              "Sleek hardware crafted for everyday performance.";

            return (
              <article key={id} className="product-card">
                <Link href={`/product/${id}`} className="card-media">
                  <span className="card-category-chip">{category}</span>
                  <img src={image} alt={title} />
                </Link>

                <div className="card-body">
                  <div className="card-meta">
                    <span className="card-brand">{brand}</span>
                    <span className="card-stock">In Stock</span>
                  </div>

                  <Link href={`/product/${id}`} className="card-title-link">
                    <h2 className="card-title">{title}</h2>
                  </Link>

                  <p className="card-desc">{desc}</p>

                  <div className="card-footer">
                    <div className="card-price-box">
                      <span className="card-price-label">Price</span>
                      <span className="card-price">${price}</span>
                    </div>

                    <div className="card-actions">
                      <Link href={`/product/${id}`} className="card-details-btn">
                        Details
                      </Link>
                      <button
                        type="button"
                        className="card-add-btn"
                        onClick={() => handleAdd(product)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default function CategoriesPage() {
  return (
    <Suspense
      fallback={
        <main className="container">
          <div className="empty-box">
            <p>Loading categories...</p>
          </div>
        </main>
      }
    >
      <CategoriesContent />
    </Suspense>
  );
}