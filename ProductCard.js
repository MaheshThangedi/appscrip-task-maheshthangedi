import React from "react";

export default function ProductCard({ product }) {
  const title = product.title || "Product";
  const isNew = product.__isNew;
  const outOfStock = product.__outOfStock;

  return (
    <article className="product-card" role="listitem">
      <div className="card-media">
        <img src={product.image} alt={title} />
        <div className="card-badges">
          {isNew && <span className="badge new">NEW PRODUCT</span>}
          {outOfStock && <span className="badge oos">OUT OF STOCK</span>}
        </div>
      </div>

      <div className="card-body">
        <div className="product-name-row">
          <h3 className="product-name">{title}</h3>
          <button className="heart-btn" aria-label="wishlist">♡</button>
        </div>

        <div className="signin-note">Sign in or Create an account to see pricing</div>

        <div className="price-row">
          <div className="price">${product.price}</div>
          <button className="add-cart">Add to Cart</button>
        </div>
      </div>
    </article>
  );
}
