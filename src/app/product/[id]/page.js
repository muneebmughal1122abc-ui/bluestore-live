"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { products } from "@/data/products";
import { useApp } from "@/context/AppContext";

function ProductDetailsContent() {
  const params = useParams();
  const { addToCart } = useApp();

  const [quantity, setQuantity] = useState(1);
  const [showPurchaseCard, setShowPurchaseCard] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const productId = Number(params?.id);
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return (
      <div className="container section-space">
        <div className="empty-state">
          <h2>Product Not Found</h2>
          <p>The product you are looking for does not exist.</p>
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const specs = product.specifications ? Object.entries(product.specifications) : [];
  const unitPrice = Number(product.price) || 0;
  const totalPrice = (unitPrice * quantity).toFixed(2);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i += 1) {
      addToCart(product);
    }
    setOrderSuccess(false);
  };

  const handleConfirmPurchase = (e) => {
    e.preventDefault();
    for (let i = 0; i < quantity; i += 1) {
      addToCart(product);
    }
    setOrderSuccess(true);
  };

  return (
    <div className="container section-space">
      <Link href="/" className="back-link">
        &larr; Back to Products
      </Link>

      <div className="detail-grid">
        <div className="detail-image-box">
          <img
            src={product.thumbnail}
            alt={product.name}
            className="detail-image"
          />
        </div>

        <div className="detail-info">
          <div className="card-badges">
            <span className="badge badge-brand">{product.brand}</span>
            <span className="badge badge-category">{product.category}</span>
          </div>

          <h1 className="detail-title">{product.name}</h1>
          <p className="detail-price">${unitPrice.toFixed(2)}</p>
          <p className="detail-desc">{product.description}</p>

          <div className="detail-actions">
            <div className="qty-box">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>

            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setShowPurchaseCard((prev) => !prev);
                setOrderSuccess(false);
              }}
            >
              {showPurchaseCard ? "Hide Checkout" : "Buy Now"}
            </button>
          </div>

          {showPurchaseCard && (
            <form className="purchase-card" onSubmit={handleConfirmPurchase}>
              <h3>Quick Purchase &amp; Order Summary</h3>
              <div className="summary-row">
                <span>Item:</span>
                <strong>{product.name}</strong>
              </div>
              <div className="summary-row">
                <span>Quantity:</span>
                <strong>{quantity}</strong>
              </div>
              <div className="summary-row total-row">
                <span>Total Amount:</span>
                <strong>${totalPrice}</strong>
              </div>

              <button type="submit" className="btn-primary full-btn">
                Confirm Purchase (${totalPrice})
              </button>

              {orderSuccess && (
                <p className="order-success-msg">
                  Order placed successfully for {quantity} x {product.name}!
                </p>
              )}
            </form>
          )}

          {specs.length > 0 && (
            <div className="specs-box">
              <h3>Specifications</h3>
              <ul className="specs-list">
                {specs.map(([key, value]) => (
                  <li key={key}>
                    <strong>{key}:</strong> <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailsPage() {
  return (
    <Suspense fallback={<div className="container section-space"><p>Loading product...</p></div>}>
      <ProductDetailsContent />
    </Suspense>
  );
}