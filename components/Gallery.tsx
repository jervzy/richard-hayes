
import React from 'react';
import { IMAGES } from '../constants';

const Gallery: React.FC = () => {
  return (
    <section id="portfolio" className="py-32 px-6 md:px-12 lg:px-24 bg-white overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 reveal">
        <div className="max-w-2xl">
          <h2 className="text-[#4d4d4d] text-[10px] font-bold uppercase tracking-[0.5em] mb-6">Our Portfolio</h2>
          <h3 className="text-4xl md:text-6xl font-light text-gray-900 leading-tight">
            Exceptional finishes, <br /><span className="italic font-normal">captured in detail.</span>
          </h3>
        </div>
        <p className="text-gray-500 max-w-sm font-light leading-relaxed text-sm">
          A collection of our recent work across Leicestershire, showcasing our dedication to clean lines and flawless surfaces.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {IMAGES.gallery.map((img, idx) => (
          <div 
            key={idx} 
            className={`reveal group relative overflow-hidden bg-gray-100 transition-all duration-700 delay-${(idx % 5) * 100} ${
              idx % 4 === 0 ? 'md:row-span-2' : ''
            }`}
          >
            <div className="aspect-[3/4] md:aspect-auto h-full w-full overflow-hidden">
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                loading="lazy"
              />
            </div>
            <div className="absolute inset-0 bg-[#4d4d4d]/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 backdrop-blur-[2px]">
              <span className="text-white/80 text-[8px] uppercase tracking-[0.4em] mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Professional Project</span>
              <h4 className="text-white text-xl font-light tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{img.title}</h4>
              <div className="w-12 h-[1px] bg-white/40 mt-4 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 py-16 border-t border-gray-100 flex flex-col items-center reveal">
        <h4 className="text-[#4d4d4d] text-xs font-bold uppercase tracking-[0.4em] mb-8">Follow the Journey</h4>
        <div className="flex gap-12">
          <a href="https://instagram.com/rhayesdecorating" target="_blank" className="text-sm font-bold tracking-widest uppercase border-b border-black/10 pb-2 hover:border-[#4d4d4d] hover:text-[#4d4d4d] transition-all duration-300">Instagram</a>
          <a href="https://facebook.com/rhayesdecorating" target="_blank" className="text-sm font-bold tracking-widest uppercase border-b border-black/10 pb-2 hover:border-[#4d4d4d] hover:text-[#4d4d4d] transition-all duration-300">Facebook</a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
