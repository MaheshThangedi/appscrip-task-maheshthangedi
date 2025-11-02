import React from "react";

export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="plp-title">
      <div className="hero-inner">
        <div className="breadcrumb">HOME <span className="sep">|</span> SHOP</div>
        <h1 id="plp-title">DISCOVER OUR PRODUCTS</h1>
        <p className="hero-sub">
          Curated collection of premium products. Browse and filter to find what suits your needs.
        </p>
      </div>
    </section>
  );
}
