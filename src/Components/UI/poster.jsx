import React from "react";
import { ArrowRight, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";

const PosterSection = () => {
  return (
    <section className="relative w-full py-6 px-4 md:px-8 overflow-hidden">
      {/* Main Container */}
      <div className="relative max-w-[1800px] mx-auto h-[500px] md:h-[550px] overflow-hidden rounded-lg group border border-white/5">
        
        {/* Background Image: High Clarity */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://plus.unsplash.com/premium_photo-1718913931807-4da5b5dd27fa?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
            alt="Iced Out Main Campaign" 
            className="w-full h-full object-cover object-center brightness-90 group-hover:scale-105 transition-transform duration-[10s] ease-out"
          />
          {/* Subtle gradient overlay to pull focus to center */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
        </div>

        {/* Centered Content Block */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <div className="space-y-6 max-w-5xl">
            <h2 className="text-5xl md:text-5xl lg:text-8xl font-black text-white leading-none tracking-tighter uppercase">
              LIMITLESS <br />
              <span className="text-transparent outline-text">STRENGTH.</span>
            </h2>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8 mt-12">
              <Link
                to="/products"
                className="group relative bg-white text-black px-12 py-5 text-[11px] font-black uppercase tracking-[0.3em] hover:bg-[#068FFF] hover:text-white transition-all duration-500 min-w-[220px]"
              >
                Shop Now
                <ArrowRight size={16} className="absolute right-6 top-1/2 -translate-y-1/2 group-hover:translate-x-2 transition-transform" />
              </Link>
              
              <Link
                to="/products"
                className="group flex items-center gap-3 text-white text-[11px] font-black uppercase tracking-[0.3em] transition-colors"
              >
                View Lookbook <MoveRight size={18} className="group-hover:translate-x-2 transition-transform hover:text-[#068FFF]" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .outline-text {
          -webkit-text-stroke: 1.5px white;
        }
        @media (max-width: 768px) {
          .outline-text {
            -webkit-text-stroke: 1px white;
          }
        }
      `}</style>
    </section>
  );
};

export default PosterSection;