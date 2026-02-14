import React, { useState, useEffect } from "react";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import products from "../../data/products";
import ProductCard from "./ProductCard";

const mapCarouselProduct = (product, index, fallbackIndexOffset, serialPrefix) => ({
  src: product.image,
  hoverSrc: product.hoverImage,
  name: product.name,
  price: `₹${product.price}`,
  category: product.category || `Object 0${fallbackIndexOffset + index}`,
  serial: product.serial || `${serialPrefix}${index + 1}`
});

const featuredProducts = products
  .slice(0, 5)
  .map((product, index) => mapCarouselProduct(product, index, 1, "SN-00"));

const topSellerProducts = products
  .slice(5, 9)
  .map((product, index) => mapCarouselProduct(product, index, 6, "SN-01"));


const FeaturedProductCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(2);
  const [hoveredFeatured, setHoveredFeatured] = useState(null);
  const [hoveredSeller, setHoveredSeller] = useState(null);

  useEffect(() => {
    const updateItems = () => {
      if (window.innerWidth >= 1024) setItemsPerView(3.5);
      else if (window.innerWidth >= 768) setItemsPerView(2.2);
      else setItemsPerView(2);
    };
    updateItems();
    window.addEventListener("resize", updateItems);
    return () => window.removeEventListener("resize", updateItems);
  }, []);

  const slideCount = featuredProducts.length;
  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % slideCount);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + slideCount) % slideCount);

  return (
    <div className="bg-transparent">
      {/* SECTION 01: FEATURED SILHOUETTES */}
      <section className="py-20 md:px-4 overflow-hidden">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="flex flex-col px-4">
              <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-[#068FFF] mb-4">Summer / Autumn 2024</span>
              <h2 className="text-4xl md:text-5xl tracking-wide text-zinc-900 font-[ubantu] leading-none uppercase">
                Featured drops
              </h2>
            </div>
            
            <div className="flex items-center gap-8 border-b border-zinc-200 pb-4">
              <div className="flex gap-6">
                <button onClick={prevSlide} className="group flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] hover:text-[#068FFF] transition-colors">
                  <Minus size={14} className="group-hover:-translate-x-1 transition-transform" /> PREV
                </button>
                <button onClick={nextSlide} className="group flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.2em] hover:text-[#068FFF] transition-colors">
                  NEXT <Plus size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          <div className="relative">
            <div 
              className="flex transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" 
              style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
            >
              {featuredProducts.map((product, idx) => (
                <ProductCard 
                  key={`feat-${idx}`} 
                  product={product} 
                  idx={idx} 
                  hoveredIndex={hoveredFeatured}
                  setHoveredIndex={setHoveredFeatured}
                  containerClassName="flex-shrink-0 px-2 md:px-4 transition-opacity duration-500"
                  containerStyle={{ width: `${100 / itemsPerView}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: TOP SELLERS */}
      <section className="py-10 md:py-20 px-4 md:px-8 bg-zinc-50/50 border-t border-zinc-100">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="flex flex-col">
              <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-[#068FFF] mb-4">Market Favorites</span>
              <h2 className="text-4xl md:text-5xl tracking-wide font-[playfair-display] text-zinc-900 leading-none uppercase">
                Top Sellers
              </h2>
            </div>
            <div className="flex items-center">
              <Link
                to="/products"
                className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] hover:text-[#068FFF] transition-colors"
              >
                View Full Inventory <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {topSellerProducts.map((product, idx) => (
              <ProductCard
                key={`sell-${idx}`}
                product={product}
                idx={idx}
                hoveredIndex={hoveredSeller}
                setHoveredIndex={setHoveredSeller}
                containerClassName=""
              />
            ))}
          </div>
          
          <div className="mt-16 md:mt-24 flex justify-between items-center text-[8px] md:text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 border-t border-zinc-100 pt-8">
            <span>Verified_Metrics</span>
            <span>Batch_Global_24</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FeaturedProductCarousel;