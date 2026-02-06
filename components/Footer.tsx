
import React from 'react';
import { SOCIAL_LINKS, IMAGES } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#4d4d4d] text-white py-24 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20">
        <div className="flex flex-col items-start">
          <div className="w-32 h-32 mb-10 transition-transform hover:scale-105 duration-500">
             <img 
                src={IMAGES.logo} 
                alt="Richard Hayes Logo" 
                className="w-full h-full object-contain filter drop-shadow-xl"
              />
          </div>
          <h2 className="text-2xl font-bold mb-5 tracking-[0.2em] uppercase leading-tight text-white">Richard Hayes</h2>
          <p className="opacity-50 leading-relaxed italic font-light max-w-sm text-sm border-l border-white/20 pl-5">
            "Dedicated to providing the highest standard of painting and decorating across Leicestershire. Specializing in precision finishes and dustless environments."
          </p>
        </div>
        
        <div className="flex flex-col justify-start pt-4">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.5em] mb-12 text-white/30">Direct Contact</h3>
          <div className="space-y-8 font-light tracking-[0.15em]">
            <div className="group">
              <p className="text-[9px] opacity-40 uppercase mb-2 font-bold">Call/Text</p>
              <p className="text-2xl group-hover:text-gray-300 transition-colors">07825 575 372</p>
            </div>
            <div className="group">
              <p className="text-[9px] opacity-40 uppercase mb-2 font-bold">Email</p>
              <p className="text-sm group-hover:text-gray-300 transition-colors">info@rhayesdecorating.co.uk</p>
            </div>
            <div className="pt-4">
              <p className="text-[9px] opacity-40 uppercase mb-2 font-bold">Serving</p>
              <p className="text-[10px] uppercase tracking-[0.3em] font-medium opacity-80">Leicestershire & The Midlands</p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col justify-start pt-4">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.5em] mb-12 text-white/30">Project Showcase</h3>
          <div className="flex flex-col gap-6">
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 hover:opacity-100 transition-all opacity-60">
              <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-[#4d4d4d] transition-all">
                <span className="font-bold text-[9px]">IG</span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.4em] font-semibold">Instagram</span>
            </a>
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 hover:opacity-100 transition-all opacity-60">
              <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-[#4d4d4d] transition-all">
                <span className="font-bold text-[9px]">FB</span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.4em] font-semibold">Facebook</span>
            </a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-white/5 text-center">
        <div className="text-[9px] opacity-30 tracking-[0.7em] uppercase mb-6">
          &copy; {new Date().getFullYear()} Richard Hayes Painting & Decorating
        </div>
        <div className="flex justify-center items-center gap-8 opacity-20 text-[7px] uppercase tracking-[0.4em]">
          <span>Dustless Sanding</span>
          <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
          <span>Interior Spraying</span>
          <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
          <span>Bespoke Wallpapering</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
