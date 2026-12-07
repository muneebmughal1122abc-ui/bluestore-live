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
    <main className="container">
      <h1>Browse by Category</h1>
      <p>Select a category button below to view matching products.</p>

      <div className="cat-pills-row" role="tablist" aria-label="Categories">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`cat-pill-btn ${isActive ? "is-selected" : ""}`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <p className="cat-count-text">
        Showing <strong>{filteredProducts.length}</strong>{" "}
        {filteredProducts.length === 1 ? "product" : "products"} in{" "}
        <strong>{selectedCategory}</strong>
      </p>

      {filteredProducts.length === 0 ? (
        <div className="empty-box">
          <h3>No products in {selectedCategory}</h3>
          <p>Try choosing another category pill above.</p>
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