"use client";

import { useMemo, useState } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function BrandsPage() {
  const brands = useMemo(() => [...new Set(products.map((p) => p.brand))], []);
  const [selectedBrand, setSelectedBrand] = useState(brands[0] || "");

  const filteredProducts = useMemo(
    () => products.filter((p) => p.brand === selectedBrand),
    [selectedBrand]
  );

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <h1>Browse by Brand</h1>
          <p>Select a brand button below to filter matching products.</p>
        </div>

        <div className="filter-buttons" role="group" aria-label="Brands">
          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              className={`filter-btn ${selectedBrand === brand ? "active" : ""}`}
              onClick={() => setSelectedBrand(brand)}
            >
              {brand}
            </button>
          ))}
        </div>

        <p className="results-count">
          Showing <strong>{filteredProducts.length}</strong>{" "}
          {filteredProducts.length === 1 ? "product" : "products"} for{" "}
          <strong>{selectedBrand}</strong>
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