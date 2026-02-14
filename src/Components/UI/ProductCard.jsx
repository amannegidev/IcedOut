import React from "react";
import { Plus } from "lucide-react";

const ProductCard = ({
  product,
  idx,
  hoveredIndex,
  setHoveredIndex,
  containerClassName = "",
  containerStyle
}) => (
  <div className={containerClassName} style={containerStyle}>
    <div
      className="group relative flex flex-col"
      onMouseEnter={() => setHoveredIndex(idx)}
      onMouseLeave={() => setHoveredIndex(null)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-zinc-100">
        <img
          src={product.src}
          alt={product.name}
          className={`h-full w-full object-cover transition-all duration-[1.5s] ${
            hoveredIndex === idx ? "scale-110 blur-sm opacity-0" : "scale-100 opacity-100"
          }`}
        />
        {product.hoverSrc && (
          <img
            src={product.hoverSrc}
            alt={product.name}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1.5s] ${
              hoveredIndex === idx ? "scale-100 opacity-100" : "scale-110 opacity-0"
            }`}
          />
        )}
        <div className="absolute top-4 left-4 md:top-6 md:left-6 z-20">
          <div className="bg-white/90 backdrop-blur-md px-2 py-1 md:px-3 md:py-1 text-[9px] md:text-[11px] font-bold text-black tracking-[0.1em]">
            {product.price}
          </div>
        </div>
      </div>

      <div className="mt-4 md:mt-8 flex justify-between items-start">
        <div className="max-w-[80%]">
          <p className="text-[8px] md:text-[9px] font-bold text-[#068FFF] uppercase tracking-widest mb-1">
            {product.category}
          </p>
          <h3 className="text-sm md:text-base font-medium tracking-tight text-zinc-800 leading-tight uppercase">
            {product.name}
          </h3>
        </div>
        <div className="flex flex-col items-end">
          <button className="w-8 h-8 md:w-10 md:h-10 border border-zinc-200 flex items-center justify-center hover:bg-black hover:border-black hover:text-white transition-all duration-500">
            <Plus size={14} />
          </button>
        </div>
      </div>

      <div className="mt-4 h-[1px] bg-zinc-100 w-full relative overflow-hidden">
        <div className="absolute inset-0 bg-black translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-700 ease-out" />
      </div>
    </div>
  </div>
);

export default ProductCard;
