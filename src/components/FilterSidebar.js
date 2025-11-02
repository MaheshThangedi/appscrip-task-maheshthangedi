import React, { useState } from "react";

/* Props:
   categories: array of category strings
   onFilterChange: function to pass {category, search}
   currentFilters: object {category, search}
*/
export default function FilterSidebar({ categories = ["all"], onFilterChange = () => {}, currentFilters = {} }) {
  const [openGroups, setOpenGroups] = useState({});

  const toggle = (g) => setOpenGroups(prev => ({ ...prev, [g]: !prev[g] }));

  return (
    <aside className="filter-sidebar" aria-label="Filters">
      <div className="filter-top">
        <strong>3425 ITEMS</strong>
        <button className="hide-filter" onClick={() => { /* placeholder */ }}>HIDE FILTER</button>
      </div>

      <div style={{ marginTop: 12 }}>
        <div style={{ marginBottom: 8, fontWeight: 700 }}>CATEGORY</div>
        <div>
          {categories.map((c) => (
            <div
              key={c}
              className={`filter-option ${currentFilters.category === c ? "active" : ""}`}
              onClick={() => onFilterChange({ category: c })}
              role="button"
              tabIndex={0}
              onKeyDown={() => onFilterChange({ category: c })}
              style={{ cursor: "pointer", textTransform: c === "all" ? "none" : "capitalize" }}
            >
              {c}
            </div>
          ))}
        </div>
      </div>

      {["CUSTOMIZBLE","IDEAL FOR","OCCASION","WORK","FABRIC","SEGMENT","SUITABLE FOR","RAW MATERIALS","PATTERN"].map((g) => (
        <div key={g} className="filter-group">
          <button className="filter-toggle" onClick={() => toggle(g)}>
            <span>{g}</span>
            <span>{openGroups[g] ? "▾" : "▸"}</span>
          </button>
          {openGroups[g] && (
            <div className="filter-options">
              <div className="filter-option">All</div>
              <div className="filter-option">Option 1</div>
              <div className="filter-option">Option 2</div>
            </div>
          )}
        </div>
      ))}
    </aside>
  );
}
