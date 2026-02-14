import React, { useState } from "react";
import { Search, X } from "lucide-react";

// --- Simple SearchBar for Header Integration ---
const InlineSearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (onSearch) onSearch(value);
  };

  const clearSearch = () => {
    setQuery("");
    if (onSearch) onSearch("");
  };

  return (
    <div className="relative group w-full max-w-sm">
      <div className="relative flex items-center">
        {/* Search Icon - Left Aligned */}
        <div className="absolute left-4 text-zinc-400 group-focus-within:text-blue-400 transition-colors pointer-events-none z-20">
          <Search size={16} strokeWidth={2.5} />
        </div>

        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder="SEARCH ARCHIVE..."
          className="w-full bg-white/5 backdrop-blur-md border border-white/10 py-3 pl-11 pr-10 text-[10px] font-bold tracking-[0.2em] uppercase text-white placeholder:text-zinc-500 focus:outline-none focus:border-blue-500 focus:bg-white/10 transition-all duration-300"
        />

        <div className="absolute right-3 flex items-center z-20">
          {query && (
            <button
              onClick={clearSearch}
              className="p-1 text-zinc-500 hover:text-blue-400 transition-colors focus:outline-none"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
      {/* Blue focus underline */}
      <div className="absolute bottom-[1px] left-0 w-0 h-[2px] bg-blue-500 group-focus-within:w-full transition-all duration-500 ease-out" />
    </div>
  );
};

// --- Main Page Component ---
export default function SearchBar() {
  const [search, setSearch] = useState("");

  return (
    <div className="bg-black font-sans selection:bg-blue-600 selection:text-white ">
      {/* Header with Blue Background Image Overlay */}
      <header className="relative w-full overflow-hidden border-b border-white/10">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2500&auto=format&fit=crop" 
            alt="Header Background" 
            className="w-full h-full object-cover object-center opacity-40 grayscale"
          />
          {/* Blue Tint Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 via-black/60 to-black" />
        </div>

        <div className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12 pt-14 pb-10">
          
          {/* Top Label with Blue Accent */}
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-blue-500" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#068FFF]">Archive Catalogue</span>
          </div>

          {/* Main Flex Row: Heading Left, Search Right */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 pb-12">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter leading-[1.1] uppercase">
              ESSENTIAL <br />
              <span className="text-transparent outline-text">HARDWARE.</span>
            </h1>

            <div className="flex flex-col items-start lg:items-end gap-4">
               <InlineSearchBar onSearch={setSearch} />
            </div>
          </div>
        </div>
      </header>

      <style>{`
        .outline-text {
          -webkit-text-stroke: 1.5px white;
          color: transparent;
        }
        @media (max-width: 768px) {
          .outline-text { -webkit-text-stroke: 1px white; }
        }
      `}</style>
    </div>
  );
}