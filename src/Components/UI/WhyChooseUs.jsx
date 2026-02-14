import React from "react";
import { Users, ShieldCheck, Globe, ArrowUpRight, ShoppingBag, Fingerprint, Box } from "lucide-react";
import { Link } from "react-router-dom"

const features = [
  {
    icon: <Fingerprint size={18} strokeWidth={1.5} />,
    title: "Curated Archives",
    desc: "A strictly selected roster of tactical garments and urban essentials sourced from global high-performance ateliers.",
    serial: "01",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: <ShieldCheck size={18} strokeWidth={1.5} />,
    title: "Verified Quality",
    desc: "Every artifact undergoes rigorous structural analysis and textile stress-testing to ensure long-term utility.",
    serial: "02",
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: <Globe size={18} strokeWidth={1.5} />,
    title: "Global Logistics",
    desc: "Seamless international transit infrastructure ensuring your hardware arrives with surgical precision.",
    serial: "03",
    image: "https://images.unsplash.com/photo-1493934558415-9d19f0b2b4d2?q=80&w=800&auto=format&fit=crop"
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16 md:py-24 px-4 md:px-12">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Layout Header - Reduced margin */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-end">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#068FFF]" />
              <span className="text-[10px] tracking-[0.5em] uppercase font-bold text-[#068FFF]">
                The Protocol
              </span>
            </div>
            <h2 className="text-3xl px-10 f md:text-6xl tracking-wide font-[playfair-display] text-zinc-900 leading-[1.1] uppercase font-bold">
              Why We <br /> <span className="text-zinc-300">Differentiate</span>
            </h2>
          </div>
          <div className="lg:col-span-6 border-l border-zinc-100 pl-8 lg:pl-16">
            <p className="text-zinc-500 text-sm md:text-base max-w-md leading-relaxed uppercase tracking-tight font-medium">
              We operate at the intersection of functional utility and high-fashion aesthetics. Our standards are engineered, not just curated.
            </p>
          </div>
        </div>

        {/* Main Content Grid - Reduced gap and min-heights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          
          {/* Left: Feature Blocks with reduced height */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-3">
            {features.map((feature, idx) => (
              <div 
                key={idx} 
                className={`group relative bg-zinc-50 p-8 flex flex-col justify-between overflow-hidden min-h-[300px] transition-all duration-700 hover:bg-black ${
                  idx === 2 ? 'md:col-span-2' : ''
                }`}
              >
                {/* Hover Background Image */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-700 bg-cover bg-center grayscale"
                  style={{ backgroundImage: `url(${feature.image})` }}
                />

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-10">
                    <div className="w-10 h-10 flex items-center justify-center bg-white rounded-full text-zinc-900 group-hover:bg-white group-hover:text-[#068FFF] transition-all duration-500 shadow-sm">
                      {feature.icon}
                    </div>
                    <span className="text-[10px] font-mono text-[#068FFF] group-hover:text-[#068FFF]">[{feature.serial}]</span>
                  </div>
                  <h3 className="text-xl font-bold tracking-tighter text-zinc-900 group-hover:text-white mb-3 uppercase transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-zinc-600 group-hover:text-zinc-200 leading-relaxed max-w-[320px] transition-colors">
                    {feature.desc}
                  </p>
                </div>
                
             
              </div>
            ))}
          </div>

          {/* Right: The Immersive Focal Card - Reduced min-height */}
          <div className="lg:col-span-5 relative group overflow-hidden bg-zinc-950 min-h-[450px] flex flex-col">
            <div 
              className="absolute inset-0 z-0 bg-cover bg-center grayscale opacity-50 transition-transform duration-[3s] ease-out group-hover:scale-110"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1200&auto=format&fit=crop')` }}
            />
            
            {/* Visual Noise Overlay */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

            <div className="relative z-20 p-10 flex flex-col h-full justify-between">
              <div className="flex justify-between items-center">
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 px-3 py-1.5 text-[9px] font-bold text-white uppercase tracking-[0.3em]">
                  Live System v.08
                </div>
                <div className="w-9 h-9 flex items-center justify-center text-white border border-white/20 rounded-full">
                  <Box size={16} strokeWidth={1} />
                </div>
              </div>
              
              <div className="max-w-sm">
                <h3 className="text-3xl md:text-4xl font-light text-white leading-[1.1] mb-6 uppercase tracking-tighter">
                  Architected for <br />
                  <span className=" font-serif text-[#068FFF] normal-case">Modern Performance</span>
                </h3>
                <p className="text-sm text-white leading-relaxed mb-8 font-medium">
                  We leverage proprietary logistics systems to ensure the gap between selection and deployment is minimized.
                </p>
               <Link to="/About">
                <button className="group flex items-center gap-4 bg-white py-4 px-6 text-black text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-zinc-200 transition-all">
                  Access Platform
                  <div className="w-6 h-px bg-black group-hover:w-10 transition-all" />
                </button> 
               </Link>
              </div>
            </div>

            {/* Technical Framing */}
            <div className="absolute top-0 left-0 w-full h-px bg-white/10" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-white/10" />
            <div className="absolute top-0 right-0 h-full w-px bg-white/10" />
          </div>
          
        </div>
      </div>
    </section>
  );
}