"use client";

import { useMemo, useState } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function CategoriesPage() {
  const categories = useMemo(() => [...new Set(products.map((p) => p.category))], []);
  const [selectedCategory, setSelectedCategory] = useState(categories[0] || "");

  const filteredProducts = useMemo(
    () => products.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <h1>Browse by Category</h1>
          <p>Select a category button below to view matching products.</p>
        </div>

        <div className="filter-buttons" role="group" aria-label="Categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-btn ${selectedCategory === category ? "active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <p className="results-count">
          Showing <strong>{filteredProducts.length}</strong>{" "}
          {filteredProducts.length === 1 ? "product" : "products"} in{" "}
          <strong>{selectedCategory}</strong>
        </p>

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}