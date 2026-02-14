import React from "react";
import ProductCard from "./ProductCard";

const FILTERS = ["All", "Tees", "Hoodies", "Shirts", "Shoes", "Jeans"];

const ProductList = ({ products, onFilterChange }) => {
  const [activeFilter, setActiveFilter] = React.useState("All");
  const [hoveredIndex, setHoveredIndex] = React.useState(null);

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    if (onFilterChange) onFilterChange(filter);
  };

  const filteredProducts = activeFilter === "All"
    ? products
    : products.filter((p) => p.category && p.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <div>
      {/* Filter Dropdown */}
      <div className="mb-8 flex justify-end ">
        <div className="relative w-32 md:w-48">
          <select
            value={activeFilter}
            onChange={e => handleFilterClick(e.target.value)}
            className="w-full px-3 py-2 pr-8 border border-zinc-200  text-[11px] md:text-xs font-bold uppercase tracking-widest bg-white text-zinc-700 appearance-none focus:outline-none focus:border-[#068FFF]focus:ring-2 focus:ring-[#4E4FEB]/20 transition-all"
          >
            {FILTERS.map((filter) => (
              <option key={filter} value={filter} className="text-zinc-700">
                {filter}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 text-xs">
            ▼
          </span>
        </div>
      </div>
      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12 md:gap-x-8 md:gap-y-16">
        {filteredProducts.map((product, idx) => (
          <ProductCard
            key={product.id}
            product={{
              src: product.image,
              hoverSrc: product.hoverImage,
              name: product.name,
              price: `₹${product.price}`,
              category: product.category || ""
            }}
            idx={idx}
            hoveredIndex={hoveredIndex}
            setHoveredIndex={setHoveredIndex}
            containerClassName=""
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;