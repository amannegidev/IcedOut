import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const bannerSlides = [
  {
    id: 1,
    title: "Tactical Archives",
    subtitle: "SYSTEM_ACCESS_GRANTED // VOL_01",
    description: "Architected for the modern nomad. Engineered for utility.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Urban Hardware",
    subtitle: "STRUCTURAL_INTEGRITY // AW24",
    description: "Precision crafted garments designed for the concrete landscape.",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Global Logistics",
    subtitle: "RAPID_DEPLOYMENT // VER_2.0",
    description: "Seamless international transit infrastructure for high-performance kits.",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600&auto=format&fit=crop",
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[85vh] md:h-[600px] lg:h-[750px] w-full overflow-hidden bg-[#0a0a0a]">
      {bannerSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-[1.2s] cubic-bezier(0.4, 0, 0.2, 1) ${
            index === currentSlide ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-105 pointer-events-none"
          }`}
        >
          {/* Background Image with Overlay */}
          <div 
            className="absolute inset-0 saturate-[0.4] brightness-[0.5]"
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          
          {/* Gradients for legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent z-10" />
          <div className="absolute inset-0 bg-black/30 z-10" />

          {/* Grid Aesthetic Overlay */}
          <div className="absolute inset-0 z-10 opacity-[0.03] pointer-events-none" 
            style={{ 
              backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, 
              backgroundSize: '60px 60px' 
            }} 
          />

          {/* Content Container */}
          <div className="absolute inset-0 flex flex-col justify-end z-20 px-4 md:px-16 lg:px-16 pb-16 md:pb-20">
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 md:gap-8">
              
              {/* Text Content */}
              <div className="flex-1 max-w-4xl">
                <div className="flex items-center gap-3 mb-3 md:mb-4 overflow-hidden">
                  <div className="h-[2px] w-6 md:w-8 bg-[#068FFF]" />
                  <span className={`text-[9px] md:text-xs font-bold tracking-[0.3em] md:tracking-[0.4em] text-white/70 uppercase transition-all duration-700 delay-300 ${index === currentSlide ? 'translate-x-0' : '-translate-x-full'}`}>
                    {slide.subtitle}
                  </span>
                </div>
                
                <h3 className={`text-4xl sm:text-7xl lg:text-9xl font-black text-white uppercase tracking-tighter leading-[1.1] mb-4 md:mb-6 transition-all duration-700 delay-500 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                  {slide.title.split(' ')[0]}<br/>
                  <span className="text-transparent stroke-white" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)' }}>
                    {slide.title.split(' ')[1]}
                  </span>
                </h3>
                
                <p className={`text-[10px] md:text-sm text-zinc-400 uppercase tracking-widest max-w-xs md:max-w-md font-medium leading-relaxed transition-all duration-700 delay-700 ${index === currentSlide ? 'opacity-70' : 'opacity-0'}`}>
                  {slide.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className={`flex flex-row md:items-center gap-2 md:gap-3 w-full md:w-auto transition-all duration-700 delay-700 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                <Link
                  to="/products"
                  className="flex-1 md:flex-none h-14 md:h-20 px-6 md:px-8 flex items-center justify-center text-[9px] md:text-xs font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-white bg-white/10 border border-white/20 backdrop-blur-md hover:bg-[#068FFF] hover:border-[#068FFF] transition-all active:scale-95"
                >
                  Shop Archive
                </Link>
                <Link
                  to="/products"
                  className="h-14 w-14 md:h-20 md:w-20 flex items-center justify-center text-white bg-white/10 border border-white/20 backdrop-blur-md hover:bg-white hover:text-black transition-all active:scale-95"
                  aria-label="Browse products"
                >
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
                </Link>
              </div>

            </div>
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute bottom-6 md:bottom-10 right-6 md:right-10 z-30 flex flex-row md:flex-col items-center md:items-end gap-4 md:gap-3">
        {bannerSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className="flex items-center gap-2 md:gap-4 group"
          >
            <span className={`text-[8px] md:text-[9px] font-mono font-bold transition-colors ${currentSlide === idx ? 'text-[#068FFF]' : 'text-white/20'}`}>
              0{idx + 1}
            </span>
            <div className={`h-[2px] transition-all duration-500 ${currentSlide === idx ? 'w-8 md:w-12 bg-[#068FFF]' : 'w-4 md:w-6 bg-white/10 group-hover:bg-white/30'}`} />
          </button>
        ))}
      </div>

      <style>{`
        .stroke-white {
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </div>
  );
};

export default HeroSection;