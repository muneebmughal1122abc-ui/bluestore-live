import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <Link href={`/product/${product.id}`} className="product-card">
      <div className="card-image-wrap">
        <img
          src={product.thumbnail}
          alt={product.name}
          className="card-image"
        />
      </div>

      <div className="card-body">
        <div className="card-badges">
          <span className="badge badge-brand">{product.brand}</span>
          <span className="badge badge-category">{product.category}</span>
        </div>

        <h3 className="card-title">{product.name}</h3>
        <p className="card-price">${Number(product.price).toFixed(2)}</p>
      </div>
    </Link>
  );
}