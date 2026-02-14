import React from "react";
import { Facebook, Instagram, Twitter, ArrowUpRight, Zap } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black text-white pt-16 md:pt-24 pb-8 md:pb-12 overflow-hidden font-sans border-t border-white/5">
      {/* CLEAN BACKGROUND ARCHITECTURE */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-white" />
        <div className="hidden md:block absolute top-0 left-[25%] w-px h-full bg-white" />
        <div className="hidden md:block absolute top-0 left-[75%] w-px h-full bg-white" />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 md:px-16">
        
        {/* MAIN ROW: CONSOLIDATED CONTENT */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6 md:gap-12 lg:gap-8 mb-16 md:mb-20 items-start">
          
          {/* 01: BRAND & CONNECT - Full width on smallest screens for impact */}
          <div className="col-span-2 lg:col-span-1 space-y-6 md:space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase leading-none mb-3 md:mb-4">
                ICED <span className="text-[#068FFF]">OUT.</span>
              </h2>
              <p className="text-zinc-500 text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-medium leading-relaxed">
                Hardware for the modern <br className="hidden md:block" />urban landscape.
              </p>
            </div>
            <div className="space-y-3">
              <span className="block text-[8px] md:text-[9px] text-zinc-600 uppercase tracking-[0.4em] font-bold">Connect</span>
              <div className="flex gap-4">
                {[Facebook, Instagram, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="text-zinc-400 hover:text-[#068FFF] transition-colors">
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* 02: INVENTORY */}
          <div className="col-span-1 space-y-5 md:space-y-6">
            <h3 className="text-[9px] md:text-[10px] font-bold text-white uppercase tracking-[0.5em]">
              Inventory
            </h3>
            <ul className="space-y-2 md:space-y-3">
              {['Archives', 'Technical Gear', 'Accessories', 'New Drops'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[10px] md:text-[11px] text-zinc-500 hover:text-white transition-colors uppercase tracking-widest flex items-center group">
                    {item} <ArrowUpRight size={10} className="ml-1 opacity-0 group-hover:opacity-100 transition-all -translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 03: PROTOCOL */}
          <div className="col-span-1 space-y-5 md:space-y-6">
            <h3 className="text-[9px] md:text-[10px] font-bold text-white uppercase tracking-[0.5em]">
              Protocol
            </h3>
            <ul className="space-y-2 md:space-y-3">
              {['Terms', 'Refunds', 'Shipping', 'Privacy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[10px] md:text-[11px] text-zinc-500 hover:text-white transition-colors uppercase tracking-widest">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 04: ACCESS & SUPPORT */}
          <div className="col-span-2 lg:col-span-1 space-y-8 mt-4 md:mt-0">
            <div className="space-y-5 md:space-y-6">
              <h3 className="text-[9px] md:text-[10px] font-bold text-white uppercase tracking-[0.5em]">
                Access
              </h3>
              <div className="relative group max-w-sm">
                <input 
                  type="email" 
                  placeholder="EMAIL ADDRESS" 
                  className="w-full bg-transparent border-b border-zinc-800 py-2 text-[10px] md:text-[11px] font-mono tracking-widest focus:outline-none focus:border-[#068FFF] px-2 transition-colors uppercase"
                />
                <button className="mt-4 text-[9px] font-black uppercase tracking-[0.3em] flex items-center gap-2 text-zinc-500 hover:text-white transition-colors">
                  Submit <Zap size={10} fill="currentColor" />
                </button>
              </div>
            </div>
            
            <div className="pt-4 border-t border-white/5 space-y-2">
              <span className="block text-[8px] md:text-[9px] text-zinc-600 uppercase tracking-[0.4em] font-bold">Support</span>
              <a href="mailto:support@icedout.in" className="block text-[10px] md:text-[11px] font-mono text-zinc-400 hover:text-white transition-colors">
                HELP@ICEDOUT.IN
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: BRAND ANCHOR */}
        <div className="relative pt-4 md:pt-8 overflow-hidden">
          {/* WATERMARK DESIGN - SCALED FOR MOBILE */}
          <div className="relative select-none pointer-events-none mb-4 md:mb-8">
            <h2 className="text-[16vw] md:text-[18vw] font-black leading-none tracking-tighter text-transparent uppercase whitespace-nowrap text-center outline-text opacity-10">
              ICED OUT
            </h2>
            <h2 className="absolute inset-0 text-[16vw] md:text-[18vw] font-black leading-none tracking-tighter text-white uppercase whitespace-nowrap text-center opacity-[0.08]">
              ICED OUT
            </h2>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 py-6 md:py-8 border-t border-white/5 text-center md:text-left">
            <div className="text-[8px] md:text-[10px] font-mono text-zinc-500 tracking-[0.3em] uppercase">
              © {currentYear} ICED OUT. ALL RIGHTS RESERVED.
            </div>
            
            <div className="flex gap-6 md:gap-8 text-[8px] md:text-[10px] font-mono text-zinc-700 tracking-[0.2em] uppercase">
              <span>EST. 2026</span>
              <span>INDIA</span>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        .outline-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.4);
        }
      `}</style>
    </footer>
  );
};

export default Footer;