import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  return (
    <div className="container section-space">
      <section className="hero-banner">
        <span className="hero-tag">BLUE &amp; WHITE CATALOG</span>
        <h1 className="hero-title">Featured Product Showcase</h1>
        <p className="hero-subtitle">
          Browse {products.length} products across brands and categories. Click any item to inspect specs and order.
        </p>
      </section>

      <section className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </div>
  );
}