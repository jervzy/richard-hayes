
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IMAGES } from '../constants';

const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-[#4d4d4d] text-white py-4 px-6 md:px-12 flex justify-between items-center shadow-2xl border-b border-white/10">
      <Link to="/" className="flex items-center gap-6 group">
        <div className="w-20 h-20 md:w-24 md:h-24 transition-transform duration-500 group-hover:scale-105 flex items-center justify-center">
          <img 
            src={IMAGES.logo} 
            alt="Richard Hayes Painting & Decorating" 
            className="w-full h-full object-contain filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]"
            loading="eager"
            onError={(e) => {
              console.error("Logo failed to load at path:", IMAGES.logo);
            }}
          />
        </div>
        <div className="hidden lg:block border-l border-white/20 pl-6">
          <h1 className="text-xl font-bold tracking-[0.25em] uppercase leading-none mb-1.5">Richard Hayes</h1>
          <p className="text-[11px] uppercase tracking-[0.45em] opacity-50 font-medium">Fine Finishes & Decor</p>
        </div>
      </Link>
      
      <div className="flex gap-10 items-center text-[10px] font-bold uppercase tracking-[0.3em]">
        <Link 
          to="/" 
          className={`hover:text-gray-300 transition-colors py-1 relative group ${location.pathname === '/' ? 'text-white' : 'text-gray-400'}`}
        >
          Home
          <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-white transition-transform duration-300 ${location.pathname === '/' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
        </Link>
        <Link 
          to="/quote" 
          className="bg-white text-[#4d4d4d] px-8 py-3.5 rounded-none hover:bg-gray-100 transition-all shadow-xl transform active:scale-95"
        >
          Get Free Quote
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
