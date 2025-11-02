import React, { useState } from "react";


const Filters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    category: "all",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedFilters = { ...filters, [name]: value };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  return (
    <div className="filters">
      <h4>FILTERS</h4>
      <div>
        <label>Category:</label>
        <select name="category" onChange={handleChange}>
          <option value="all">All</option>
          <option value="men's clothing">Men</option>
          <option value="women's clothing">Women</option>
          <option value="jewelery">Jewelry</option>
          <option value="electronics">Electronics</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
