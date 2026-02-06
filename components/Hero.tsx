
import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden flex items-center">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[25s] scale-110 animate-[slow-zoom_25s_infinite_alternate]"
        style={{ backgroundImage: `url(${IMAGES.hero})` }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
      
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-24">
        <div className="max-w-4xl">
          <div className="inline-block px-4 py-1 mb-6 border-l-2 border-white/40 bg-white/5 backdrop-blur-sm animate-in fade-in slide-in-from-left duration-1000">
            <span className="text-[10px] uppercase tracking-[0.5em] text-white font-bold">Leicestershire & The Midlands</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extralight text-white mb-8 leading-[1.1] drop-shadow-2xl animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
            Precision <br />
            <span className="font-bold">Craftsmanship.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl font-light leading-relaxed tracking-wide animate-in fade-in slide-in-from-bottom duration-1000 delay-400">
            Transforming luxury interiors with specialized spraying, dustless sanding, and bespoke wallpapering.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 animate-in fade-in slide-in-from-bottom duration-1000 delay-500">
            <Link 
              to="/quote" 
              className="inline-block bg-white text-[#4d4d4d] px-12 py-5 text-sm font-bold tracking-[0.3em] uppercase hover:bg-gray-100 transition-all transform hover:-translate-y-1 hover:shadow-2xl text-center active:scale-95"
            >
              Get Free Estimate
            </Link>
            <a 
              href="#portfolio" 
              className="inline-block bg-transparent border border-white/30 backdrop-blur-md text-white px-12 py-5 text-sm font-bold tracking-[0.3em] uppercase hover:bg-white/10 transition-all text-center active:scale-95"
            >
              View Portfolio
            </a>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.15); }
        }
      `}</style>
      
      <div className="absolute bottom-12 right-12 hidden md:flex items-center gap-6 animate-in fade-in slide-in-from-right duration-1000 delay-700">
        <div className="h-[1px] w-24 bg-white/20"></div>
        <span className="text-white/40 text-[9px] uppercase tracking-[0.6em] select-none whitespace-nowrap">EST. QUALITY DECORATING</span>
      </div>
    </section>
  );
};

export default Hero;
