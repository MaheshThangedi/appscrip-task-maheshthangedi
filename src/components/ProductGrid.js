import React from "react";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products = [] }) {
  return (
    <div className="product-grid" role="list">
      {products.length ? (
        products.map((p) => <ProductCard key={p.__uid || p.id} product={p} />)
      ) : (
        <div style={{ padding: 20 }}>No products to show.</div>
      )}
    </div>
  );
}
