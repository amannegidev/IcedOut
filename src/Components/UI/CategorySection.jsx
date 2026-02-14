import React from "react";
import { ArrowRight, MoveUpRight } from "lucide-react";

const categories = [
  { name: "New Arrivals", items: "2,500+ Items", image: "/Images/new.png" },
  { name: "Men", items: "1,800+ Items", image: "/Images/men.png" },
  { name: "Women", items: "3,200+ Items", image: "/Images/woman.png" },
  { name: "Accessories", items: "1,100+ Items", image: "/Images/accessories.png" },
  { name: "Collections", items: "5,700+ Items", image: "/Images/collection.png" },
  { name: "Sale", items: "890+ Items", image: "/Images/sale.png" }
];

const CategorySection = ({ isVisible }) => {
  return (
    <section className="bg-[#EEEEEE] py-20 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header: Cleaner, better typography hierarchy */}
        <div className={`mb-16 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-4 mb-4">
            <div className="h-[1px] w-12 bg-[#4E4FEB]"></div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#4E4FEB]">Categories</span>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1D1616] leading-none uppercase">
              The Essentials
            </h2>
            <p className="text-zinc-600 max-w-md text-sm md:text-base leading-relaxed">
              Explore our curated selection of urban wear designed for the modern landscape. Precision crafted, streetwear inspired.
            </p>
          </div>
        </div>

        {/* Grid: Using a cleaner, tighter layout with consistent aspect ratios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((category, index) => (
            <div
              key={category.name}
              className={`group relative bg-[#1D1616] rounded-xl overflow-hidden cursor-pointer transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image Layer: Centered and contained. Transitions from tinted white to full color */}
              <div className="relative h-64 w-full flex items-center justify-center p-12 transition-transform duration-500 group-hover:scale-110">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-contain filter brightness-0 invert opacity-40 group-hover:filter-none group-hover:opacity-100 transition-all duration-500" 
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/150/1D1616/EEEEEE?text=' + category.name }}
                />
              </div>

              {/* Text Layer: Professional bottom-left alignment */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D1616] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-end z-10">
                <div>
                  <h3 className="text-xl font-bold text-[#EEEEEE] uppercase tracking-wider mb-1">
                    {category.name}
                  </h3>
                  <p className="text-xs text-[#D84040] font-medium tracking-wide">
                    {category.items}
                  </p>
                </div>
                
                {/* Visual Feedback on hover */}
                <div className="h-10 w-10 bg-[#EEEEEE]/10 backdrop-blur-md rounded-full flex items-center justify-center text-[#EEEEEE] border border-[#EEEEEE]/20 group-hover:bg-[#D84040] group-hover:text-[#EEEEEE] group-hover:border-[#D84040] transition-all duration-300">
                  <MoveUpRight size={18} />
                </div>
              </div>

              {/* Subtle top border line for premium feel */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-[#EEEEEE]/10 group-hover:bg-[#4E4FEB]/50"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA for site flow */}
        <div className="mt-16 flex justify-center">
          <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest border-b-2 border-[#1D1616] pb-1 text-[#1D1616] hover:text-[#068FFF]hover:border-[#068FFF]transition-all">
            View All Collections <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;