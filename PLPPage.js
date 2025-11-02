import React, { useEffect, useState } from "react";
import FilterSidebar from "./FilterSidebar";
import ProductGrid from "./ProductGrid";

export default function PLPPage() {
  const [baseProducts, setBaseProducts] = useState([]);
  const [visibleProducts, setVisibleProducts] = useState([]);
  const [categories, setCategories] = useState(["all"]);
  const [filters, setFilters] = useState({ category: "all", search: "" });
  const perLoad = 12;

  useEffect(() => {
    // fetch products + categories
    Promise.all([
      fetch("https://fakestoreapi.com/products").then((r) => r.json()),
      fetch("https://fakestoreapi.com/products/categories").then((r) => r.json()),
    ])
      .then(([prods, cats]) => {
        const big = createLargeCatalog(prods, 60);
        setBaseProducts(big);
        setCategories(["all", ...cats]);
        setVisibleProducts(big.slice(0, perLoad));
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    applyFilters(false);
    // eslint-disable-next-line
  }, [filters, baseProducts]);

  function createLargeCatalog(source, targetCount) {
    const out = [];
    let i = 0;
    while (out.length < targetCount) {
      const s = source[i % source.length];
      const copy = { ...s, __uid: `${s.id}-${out.length}` };
      copy.__outOfStock = Math.random() < 0.12;
      copy.__isNew = Math.random() < 0.2;
      out.push(copy);
      i++;
    }
    // shuffle
    for (let j = out.length - 1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j + 1));
      [out[j], out[k]] = [out[k], out[j]];
    }
    return out;
  }

  const handleFilterChange = (next) => {
    setFilters((prev) => ({ ...prev, ...next }));
  };

  const applyFilters = (loadMore = false) => {
    const cat = filters.category || "all";
    const term = (filters.search || "").toLowerCase();

    let filtered = baseProducts.slice();
    if (cat !== "all") filtered = filtered.filter((p) => p.category === cat);
    if (term) filtered = filtered.filter((p) => p.title.toLowerCase().includes(term));

    if (loadMore) {
      const next = filtered.slice(visibleProducts.length, visibleProducts.length + perLoad);
      setVisibleProducts((prev) => [...prev, ...next]);
      return;
    }

    setVisibleProducts(filtered.slice(0, perLoad));
  };

  const loadMore = () => applyFilters(true);

  // infinite scroll
  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.offsetHeight - 200;
      if (nearBottom && visibleProducts.length < baseProducts.length) {
        loadMore();
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line
  }, [visibleProducts, baseProducts, filters]);

  return (
    <main className="main-content">
      <FilterSidebar
        categories={categories}
        onFilterChange={handleFilterChange}
        currentFilters={filters}
      />

      <section className="product-section">
        <div className="product-controls">
          <div className="left-controls"><strong>RECOMMENDED</strong></div>
          <div className="right-controls">
            <input
              className="search-input"
              placeholder="Search for products..."
              value={filters.search}
              onChange={(e) => handleFilterChange({ search: e.target.value })}
            />
          </div>
        </div>

        <ProductGrid products={visibleProducts} />

        <div className="load-more-wrap">
          {visibleProducts.length < baseProducts.filter(p => (filters.category === "all" ? true : p.category === filters.category) && (filters.search ? p.title.toLowerCase().includes(filters.search.toLowerCase()) : true)).length ? (
            <button className="load-more" onClick={loadMore}>Load more</button>
          ) : (
            <div className="end-msg">End of catalog</div>
          )}
        </div>
      </section>
    </main>
  );
}
