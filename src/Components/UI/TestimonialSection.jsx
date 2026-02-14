import React, { useState } from "react";
import { 
  ShieldCheck, 
  Quote, 
  Star,
  ChevronRight,
  ChevronLeft
} from "lucide-react";

const testimonials = [
  {
    name: "Amara Collins",
    role: "Graphic Designer",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    review: "Working with IcedOut was a transformative experience. Their eye for detail and ability to create mesmerizing streetwear styles are unmatched.",
    stars: 5
  },
  {
    name: "Kai Sterling",
    role: "Urban Enthusiast",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    review: "IcedOut's drops are always on point. The quality and exclusivity make every purchase feel special. Highly recommended for tactical fits.",
    stars: 5
  },
  {
    name: "Lena Harper",
    role: "Fashion Blogger",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    review: "From fast shipping to unique designs, IcedOut delivers every time. My followers always ask where I get my hardware.",
    stars: 4
  },
];

export default function TestimonialSection() {
  const [selected, setSelected] = useState(0);

  const nextTestimonial = () => {
    setSelected((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevTestimonial = () => {
    setSelected((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section className="py-20 px-4 md:px-16 bg-white  ">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Left: Active Testimonial Display */}
          <div className="lg:col-span-7">
            <div className="mb-6 text-black">
              <Quote size={60} fill="currentColor" stroke="none" className="opacity-60" />
            </div>
            
            <div className="min-h-[180px] mb-10">
              {/* Refined Review Text: Restored original font-weight and letter-spacing */}
              <p className="text-xl md:text-xl uppercase tracking-loose text-zinc-500 leading-[1.4] mb-8">
                {testimonials[selected].review}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <img
                      src={testimonials[selected].avatar}
                      alt={testimonials[selected].name}
                      className="w-16 h-16 rounded-full object-cover grayscale border border-zinc-200"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-black text-white p-1 rounded-full border-2 border-white shadow-sm">
                      <ShieldCheck size={12} />
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-bold uppercase tracking-tighter text-zinc-900">
                      {testimonials[selected].name}
                    </div>
                    <div className="text-[10px] font-bold text-[#068FFF] uppercase tracking-widest flex items-center gap-3 mt-0.5">
                      {testimonials[selected].role} 
                      <span className="w-4 h-[1px] bg-zinc-200" />
                    </div>
                  </div>
                </div>

                {/* Mobile-Only Navigation Buttons (Right of Name) */}
                <div className="flex md:hidden gap-2">
                  <button 
                    onClick={prevTestimonial}
                    className="w-11 h-11 flex items-center justify-center border border-zinc-200 rounded hover:bg-black hover:text-white transition-all duration-300"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button 
                    onClick={nextTestimonial}
                    className="w-11 h-11 flex items-center justify-center border border-zinc-200 rounded hover:bg-black hover:text-white transition-all duration-300"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Desktop Navigation Controls (Hidden on Mobile) */}
            <div className="hidden md:flex items-center gap-8 pt-8 border-t border-zinc-100">
              <div className="flex gap-2">
                <button 
                  onClick={prevTestimonial}
                  className="w-12 h-12 flex items-center justify-center border border-zinc-200 rounded hover:bg-black hover:text-white transition-all duration-300 group"
                >
                  <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
                </button>
                <button 
                  onClick={nextTestimonial}
                  className="w-12 h-12 flex items-center justify-center border border-zinc-200 rounded hover:bg-black hover:text-white transition-all duration-300 group"
                >
                  <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-[0.3em] mb-0.5">Sequence</span>
                <span className="text-xs font-mono font-bold tracking-widest text-zinc-900">
                   {String(selected + 1).padStart(2, '0')} <span className="text-zinc-200 px-1">/</span> {String(testimonials.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Technical Selection List */}
          <div className="lg:col-span-5 space-y-2">
            <div className="text-[10px] font-bold  text-[#068FFF]  uppercase tracking-[0.4em] mb-4 flex items-center gap-4">
              <span className="w-6 h-px bg-[#068FFF]" /> Verified Submissions
            </div>
            {testimonials.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => setSelected(idx)}
                className={`w-full group relative text-left p-6 transition-all duration-500 border-l-4 overflow-hidden ${
                  selected === idx 
                    ? "bg-zinc-900 border-zinc-900 translate-x-2 shadow-lg shadow-zinc-200" 
                    : "bg-zinc-50 border-transparent hover:bg-zinc-100"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[9px] font-mono font-bold tracking-widest ${selected === idx ? "text-zinc-500" : "text-zinc-300"}`}>
                    LOG_{t.id}
                  </span>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={10} 
                        fill={i < t.stars ? "#f8df24ff" : "transparent"} 
                        stroke={i < t.stars ? "#f8df24ff" : (selected === idx ? "#3f3f46" : "#d4d4d8")}
                        className="transition-colors"
                      />
                    ))}
                  </div>
                </div>
                <div className={`text-xl font-bold uppercase tracking-tighter transition-colors ${selected === idx ? "text-white" : "text-zinc-900"}`}>
                  {t.name}
                </div>
                <div className={`text-[10px] font-bold uppercase tracking-[0.15em] ${selected === idx ? "text-[#068FFF]" : "text-zinc-400"}`}>
                  {t.role}
                </div>
                
                {selected === idx && (
                  <div className="absolute -right-2 -bottom-2 opacity-10 pointer-events-none">
                    <Quote size={80} fill="white" stroke="none" />
                  </div>
                )}
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}