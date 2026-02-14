import React, { useEffect, useState } from "react";
import { ShoppingCart, Search, User, Menu } from "lucide-react";
import { useLocation } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger theme change after 50px of scrolling
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 font-sans ${
      isHome
        ? (scrolled ? "bg-white py-3 shadow-md" : "bg-transparent py-6")
        : "bg-white py-3 shadow-md text-black"
    }`}> 
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between uppercase">

        {/* Logo */}
        <a href="/" className="flex items-center space-x-1 group">
          <div className={`w-1.5 h-6 transition-colors duration-300 ${isHome ? (scrolled ? 'bg-black' : 'bg-[#4E4FEB]') : 'bg-black'}`} />
          <h1 className={`text-2xl font-black tracking-tighter transition-colors duration-300 ${isHome ? (scrolled ? 'text-black' : 'text-white') : 'text-black'}`}>
            Iced<span className={isHome ? (scrolled ? 'text-zinc-400' : 'text-[#4E4FEB]') : 'text-zinc-400'}>Out</span>
          </h1>
        </a>

        {/* Menu Links */}
        <div className={`hidden md:flex space-x-10 text-[11px] font-bold tracking-[0.3em] transition-colors duration-300 ${
          isHome ? (scrolled ? 'text-black' : 'text-white') : 'text-black'
        }`}>
          <a href="/" className="hover:text-[#4E4FEB] transition-colors">Home</a>
          <a href="/products" className="hover:text-[#4E4FEB] transition-colors">Products</a>
          <a href="/about" className="hover:text-[#4E4FEB] transition-colors">About</a>
          <a href="/contact" className="hover:text-[#4E4FEB] transition-colors">Contact</a>
        </div>

        {/* Icons */}
        <div className={`flex items-center space-x-6 transition-colors duration-300 ${
          isHome ? (scrolled ? 'text-black' : 'text-white') : 'text-black'
        }`}>
          {/* Search */}
          <button className="hover:text-[#4E4FEB] transition-all hover:scale-110">
            <Search className="w-5 h-5" strokeWidth={1.5} />
          </button>

          {/* Cart */}
          <button className="relative hover:text-[#4E4FEB] transition-all hover:scale-110">
            <ShoppingCart className="w-5 h-5" strokeWidth={1.5} />
            <span className="absolute -top-1.5 -right-1.5 bg-[#4E4FEB] text-white text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              1
            </span>
          </button>

          {/* Login / User Profile */}
          <a href="/login" className="hover:text-[#4E4FEB] transition-all hover:scale-110">
            <User className="w-5 h-5" strokeWidth={1.5} />
          </a>

          {/* Mobile Menu */}
          <button className="md:hidden">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;